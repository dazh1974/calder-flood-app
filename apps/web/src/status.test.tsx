// @vitest-environment jsdom
import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { App } from "./status";
test("announces an outage and allows retry", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce(
        Response.json({ database: "offline" }, { status: 503 }),
      )
      .mockResolvedValueOnce(Response.json({ database: "ready" })),
  );
  render(<App />);
  await screen.findByText(/database offline/i);
  const button = screen.getByRole("button");
  button.focus();
  expect(document.activeElement).toBe(button);
  fireEvent.click(button);
  await screen.findByText(/database ready/i);
  vi.unstubAllGlobals();
});
