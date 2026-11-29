"""Computed foreground/background contrast for readable text in note surfaces."""
def check_note(locator):
    failures = locator.evaluate("""surface => {
      const rgba = value => value.match(/[\\d.]+/g).map(Number);
      const luminance = rgb => rgb.slice(0, 3).reduce((sum, n, i) => {
        const v = n / 255;
        return sum + [0.2126, 0.7152, 0.0722][i] *
          (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
      }, 0);
      const failures = [];
      const walker = document.createTreeWalker(surface, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode, element = node.parentElement;
        if (!node.textContent.trim() || !element.getClientRects().length) continue;
        const foreground = luminance(rgba(getComputedStyle(element).color));
        for (let layer = element; layer; layer = layer.parentElement) {
          const background = rgba(getComputedStyle(layer).backgroundColor);
          if (background.length === 4 && background[3] < 1) continue;
          const light = luminance(background);
          const ratio = (Math.max(light, foreground) + .05) / (Math.min(light, foreground) + .05);
          if (ratio < 4.5) failures.push([node.textContent.trim(), ratio.toFixed(2)]);
          break;
        }
      }
      return failures;
    }""")
    assert not failures, failures
