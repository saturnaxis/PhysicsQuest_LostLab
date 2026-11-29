def set_digits(page, field, digits):
    reels = page.locator(f'[data-digits="{field}"] [role="spinbutton"]')
    assert reels.count() == len(digits)
    for index, goal in enumerate(digits):
        reel = reels.nth(index)
        difference = (int(goal) - int(reel.inner_text())) % 10
        for _ in range(min(difference, 10 - difference)):
            reel.press('ArrowUp' if difference <= 5 else 'ArrowDown')
