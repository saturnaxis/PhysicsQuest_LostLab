def set_digits(page, field, digits):
    reels = page.locator(f'[data-digits="{field}"] [role="spinbutton"]')
    assert reels.count() == len(digits)
    for index, goal in enumerate(digits):
        reel = reels.nth(index)
        difference = (int(goal) - int(reel.inner_text())) % 10
        for _ in range(min(difference, 10 - difference)):
            reel.press('ArrowUp' if difference <= 5 else 'ArrowDown')


def direct_chapter(page, chapter=4):
    page.locator('#selectChapter').click()
    page.locator(f'[data-direct="{chapter}"]').click()


def open_station(page):
    if page.locator('#resumeCampaign').is_enabled():
        page.locator('#resumeCampaign').click()
    else:
        direct_chapter(page)
