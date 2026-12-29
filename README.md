# Playwright auto-wait simulator for button actionability

**[Try the live demo →](https://onchainalpha.github.io/playwright-auto-wait/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Move through a fictional loading sequence. A button appears before it stops moving, becomes enabled and clears a blocking overlay. Compare readiness with the click deadline.

![At 350 milliseconds the button is visible and stable while two checks are still pending.](preview.png)

## Try it in your browser

1. At 350 ms the target is visible and steady. It becomes enabled at 400 ms, but the simulated overlay still intercepts the click.
2. Select **Short deadline**. The pending request has expired. Moving the clock forward makes the target available for a new click while the first request stays timed out.
3. Choose **Play timeline** after resetting the example. It runs in slow motion. Once all four checks pass, select **Open preview** to change the local receipt.

The timeline uses fixed milestones so the exercise is reproducible. Its times are not Playwright polling intervals. The optional test below starts the local timeline and lets the click wait for the initially disabled button.

This offline model assumes one target outside any inert region. Its times are fictional milestones. The local button becomes available when the simulated checks pass. Playwright itself is not running on this page.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { timeline, milestones } = require("./model.js");
const state = timeline(350, 850);
console.log(milestones.length, state.status, state.readyAt); // 4 Waiting 600
```

[Download the demo](https://github.com/OnchainAlpha/playwright-auto-wait/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The demo and model tests run offline with no package installation.

## Playwright Test example

This optional example uses the local demo as its fixture. In an existing Playwright Test project, save it as `demo.spec.mjs` beside `index.html`. See the [Playwright documentation](https://playwright.dev/docs/actionability) for the API behind this exercise.

```js
import { test, expect } from "@playwright/test";

test("playwright-auto-wait", async ({ page }) => {
  await page.goto(new URL("./index.html", import.meta.url).href);
  await page.getByRole("button", { name: "Play timeline" }).click();
  await page.getByRole("button", { name: "Open preview" }).click({ timeout: 8000 });
  await expect(page.getByTestId("receipt")).toHaveText("Preview open");
});
```

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20playwright-auto-wait) to request access. Mention `playwright-auto-wait` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
