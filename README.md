# Squad Gaming SWRP

The Star Wars Roleplay site is a static GitHub Pages site served from the root of main at https://squadgaming.net/. Open index.html locally to preview it. No build step is required. The arcane directory is a separate game.

- The original silent hero loop and poster live in assets/hero.mp4 and assets/hero-poster.jpg.
- Keep both Discord links pointed at the active Squad Gaming invite. Check the destination before announcing a release.
- Add public development updates at the top of #updates. Each article needs a unique dispatch-NNN id, a dated summary and the same id in its permalink. Group improvements and small fixes with the relevant release. Preserve old links.
- donate/index.html sells the Supporter ranks. Its three links come from Stripe (const SHOP); while they are empty the shop says it opens soon. The game server asks Stripe who pays, so the page itself never gives a rank.
- Run node check.mjs before publishing. Check the hero loop, mobile navigation, world selector, changelog and legacy gallery on desktop and mobile.
