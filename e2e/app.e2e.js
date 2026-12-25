import { expect, test } from "@playwright/test";

test("shows the Frontend Harness heading on the home page", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Frontend Harness",
      exact: true,
    }),
  ).toBeVisible();
});
