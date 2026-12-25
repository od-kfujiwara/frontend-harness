import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import App from "./App";

test("renders the Frontend Harness heading", () => {
  const markup = renderToStaticMarkup(<App />);

  expect(markup).toMatch(/<h1\b[^>]*>Frontend Harness<\/h1>/);
});
