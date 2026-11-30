from play_controls import open_station
"""Verify real audio decoding and room changes with an offline file URL."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'))
    page = browser.new_page(offline=True, viewport={'width': 375, 'height': 680})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.add_init_script("""{
      window.loopLengths = [];
      window.foleyStarts = 0;
      window.musicStarts = 0;
      const original = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function(...args) {
        if (this.loop && this.buffer && this.buffer.duration>100) window.musicStarts++;
        else if (this.loop && this.buffer) window.loopLengths.push(this.buffer.duration);
        else window.foleyStarts++;
        return original.apply(this,args);
      };
    }""")
    page.goto((Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri())
    open_station(page)
    page.locator('#begin').click()
    page.wait_for_function('loopLengths.some(length => Math.abs(length-22)<0.1)')
    for _ in range(5):
        page.locator('#begin').click()
    page.wait_for_function('loopLengths.some(length => Math.abs(length-24)<0.1)')
    page.locator('#openSurvey').click()
    page.evaluate('window.beforeDetent=foleyStarts')
    page.locator('#wheel-dx').press('ArrowRight')
    page.wait_for_function('foleyStarts>beforeDetent')
    wheel=page.locator('#wheel-dx')
    before=int(wheel.get_attribute('aria-valuenow'))
    wheel.hover()
    page.mouse.wheel(0,-120)
    page.wait_for_function('(value) => +document.querySelector("#wheel-dx").getAttribute("aria-valuenow") === value', arg=before+1)
    bounds=wheel.bounding_box()
    x,y=bounds['x']+bounds['width']/2,bounds['y']+bounds['height']/2
    radius=bounds['width']*.35
    page.mouse.move(x,y-radius)
    page.mouse.down()
    page.mouse.move(x+radius,y,steps=8)
    page.mouse.up()
    assert int(wheel.get_attribute('aria-valuenow')) > before+1
    page.locator('#closeEvidence').click()
    assert 'data:image/svg+xml' in page.locator('#inspect').evaluate('(el) => getComputedStyle(el).cursor')
    for count, (room, duration) in enumerate([(2,17),(3,22),(4,22),(5,22),(2,17)], start=3):
        page.evaluate('(room) => stationAmbient.setRoom(room, 0)', room)
        page.wait_for_function('([count,duration]) => loopLengths.length===count && Math.abs(loopLengths.at(-1)-duration)<0.1', arg=[count,duration])
    assert len(page.evaluate('loopLengths'))==7
    page.locator('#menuButton').click()
    page.locator('#ambientToggle').click()
    assert page.locator('#ambientDialog').is_visible()
    ambient=page.locator('#ambientVolume')
    effects=page.locator('#effectsVolume')
    music=page.locator('#musicVolume')
    assert [control.input_value() for control in (ambient,effects,music)]==['10','20','5']
    page.wait_for_function('musicStarts===1')
    ambient.press('End')
    ambient.press('Home')
    assert page.locator('#ambientReading').inner_text()=='0%'
    assert effects.input_value()=='20' and music.input_value()=='5'
    music.press('Home')
    music.press('ArrowRight')
    effects.press('Home')
    assert page.locator('#effectsReading').inner_text()=='0%'
    page.locator('#closeAmbient').click()
    assert page.locator('#ambientToggle').evaluate('(el) => el === document.activeElement')
    page.locator('#closeMenu').click()
    page.locator('#openSurvey').click()
    page.evaluate('window.beforeDetent=foleyStarts')
    page.locator('#wheel-dx').press('ArrowRight')
    assert page.evaluate('foleyStarts===beforeDetent && musicStarts===1')
    page.reload()
    open_station(page)
    page.locator('#menuButton').click()
    page.locator('#ambientToggle').click()
    assert [control.input_value() for control in (ambient,effects,music)]==['0','0','1']
    page.wait_for_function('musicStarts===1')
    assert page.evaluate('foleyStarts===0')
    page.locator('#closeAmbient').click()
    page.locator('#closeMenu').click()
    assert page.evaluate('document.documentElement.scrollHeight <= innerHeight')
    assert not errors, errors
    reduced = browser.new_page(offline=True,reduced_motion='reduce')
    reduced.goto((Path(__file__).resolve().parents[1] / 'dist/index.html').as_uri())
    open_station(reduced)
    reduced.locator('#begin').click()
    assert reduced.locator('.scene-approach .approach-view').evaluate('(el) => getComputedStyle(el).animationName')=='none'
    browser.close()
print('Offline ambience and music, independent channel settings, persistence, and mobile layout passed.')
