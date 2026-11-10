import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

/**
 * Baseline capture for the static export.
 *
 * Runs once per project (desktop-chromium, mobile-chromium) with a single
 * worker. Records console errors, page errors, failed requests and HTTP
 * error responses, checks for horizontal overflow, verifies primary
 * navigation, and writes descriptive screenshots plus a JSON runtime report
 * under test-results/baseline/.
 */

const captureDir = path.join("test-results", "baseline");
fs.mkdirSync(captureDir, { recursive: true });

async function scrollThroughPage(page: Page) {
  // Trigger scroll-reveal sections so captures are not blank.
  // The site sets `scroll-behavior: smooth` globally, so each scrollTo would
  // animate and the sweep would never land on most sections. Jump instantly
  // for the duration of the sweep, then restore the previous value.
  await page.evaluate(async () => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const step = Math.max(200, Math.round(window.innerHeight * 0.8));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
    window.scrollTo(0, 0);

    root.style.scrollBehavior = previous;
  });

  // Every Reveal block must have registered as visible before capturing.
  await expect
    .poll(
      () =>
        page.evaluate(
          () => document.querySelectorAll(".reveal:not(.is-visible)").length,
        ),
      { timeout: 5_000, message: "scroll-reveal blocks should be visible" },
    )
    .toBe(0);

  await page.waitForTimeout(400);
}

test.describe("baseline homepage capture", () => {
  test("renders, navigates, and captures without overflow", async ({ page }) => {
    const projectName = test.info().project.name;
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedRequests: string[] = [];
    const errorResponses: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("requestfailed", (request) => {
      failedRequests.push(
        `${request.method()} ${request.url()} — ${request.failure()?.errorText ?? "unknown"}`,
      );
    });
    page.on("response", (response) => {
      if (response.status() >= 400) {
        errorResponses.push(`${response.status()} ${response.url()}`);
      }
    });

    await page.goto("/", { waitUntil: "networkidle" });

    /* --- Critical rendering ------------------------------------------- */
    const heading = page.locator("h1");
    await expect(heading).toHaveCount(1);
    await expect(heading).toBeVisible();
    await expect(heading).toContainText("Java & Spring Boot backend engineering");

    for (const id of ["services", "work", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }

    /* --- Navigation ---------------------------------------------------- */
    if (projectName === "mobile-chromium") {
      const menuButton = page.getByRole("button", { name: "Open navigation menu" });
      await expect(menuButton).toBeVisible();
      await menuButton.click();

      const mobileNav = page.getByRole("navigation", { name: "Mobile" });
      await expect(mobileNav).toBeVisible();
      await expect(mobileNav.getByRole("link", { name: "Services" })).toBeVisible();

      await page.keyboard.press("Escape");
      await expect(mobileNav).toBeHidden();
    } else {
      const primaryNav = page.getByRole("navigation", { name: "Primary" });
      await expect(primaryNav).toBeVisible();
      await expect(primaryNav.getByRole("link", { name: "Services" })).toBeVisible();
      await expect(primaryNav.getByRole("link", { name: "Discuss a project" })).toBeVisible();
    }

    /* --- Horizontal overflow ------------------------------------------ */
    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      const viewportWidth = window.innerWidth;
      const offenders: string[] = [];

      for (const element of Array.from(document.body.querySelectorAll<HTMLElement>("*"))) {
        if (element.closest('[aria-hidden="true"]')) continue;
        if (element.getClientRects().length === 0) continue;

        const rect = element.getBoundingClientRect();
        if (rect.right > viewportWidth + 1) {
          const label = element.tagName.toLowerCase();
          const id = element.id ? `#${element.id}` : "";
          offenders.push(`${label}${id} right=${Math.round(rect.right)}`);
        }
      }

      return {
        scrollWidth: root.scrollWidth,
        clientWidth: root.clientWidth,
        viewportWidth,
        offenders: offenders.slice(0, 20),
      };
    });

    expect(
      overflow.scrollWidth,
      `horizontal overflow: ${JSON.stringify(overflow)}`,
    ).toBeLessThanOrEqual(overflow.clientWidth + 1);

    /* --- Screenshots --------------------------------------------------- */
    await scrollThroughPage(page);

    await page.screenshot({
      path: path.join(captureDir, `homepage-${projectName}.png`),
      animations: "disabled",
    });
    await page.screenshot({
      path: path.join(captureDir, `homepage-${projectName}-full.png`),
      fullPage: true,
      animations: "disabled",
    });

    // Readable, per-section evidence (a single tall page shot is unreadable).
    // Hide the sticky header only for these captures: element screenshots use
    // captureBeyondViewport, which would otherwise paint the header mid-clip.
    const headerStyle = await page.addStyleTag({
      content: "header.sticky { visibility: hidden !important; }",
    });

    for (const id of ["services", "work", "contact"]) {
      const section = page.locator(`#${id}`);
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      await section.screenshot({
        path: path.join(captureDir, `section-${id}-${projectName}.png`),
        animations: "disabled",
      });
    }

    await headerStyle.evaluate((element) => element.parentNode?.removeChild(element));
    await page.evaluate(() => window.scrollTo(0, 0));

    /* --- Runtime report ------------------------------------------------ */
    fs.writeFileSync(
      path.join(captureDir, `runtime-${projectName}.json`),
      JSON.stringify(
        {
          project: projectName,
          browserVersion: page.context().browser()?.version(),
          viewport: page.viewportSize(),
          documentHeight: await page.evaluate(
            () => document.documentElement.scrollHeight,
          ),
          reveals: await page.evaluate(() => ({
            total: document.querySelectorAll(".reveal").length,
            hidden: document.querySelectorAll(".reveal:not(.is-visible)").length,
          })),
          heading: (await heading.textContent())?.trim(),
          consoleErrors,
          pageErrors,
          failedRequests,
          errorResponses,
          overflow,
        },
        null,
        2,
      ),
    );

    expect(consoleErrors, "console errors").toEqual([]);
    expect(pageErrors, "uncaught page errors").toEqual([]);
    expect(failedRequests, "failed network requests").toEqual([]);
    expect(errorResponses, "HTTP error responses").toEqual([]);
  });
});
