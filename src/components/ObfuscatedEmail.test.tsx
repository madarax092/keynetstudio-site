import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ObfuscatedEmail } from "./ObfuscatedEmail";
import { site } from "@/content/site";

const parts = site.links.emailParts;
const address = `${parts[0]}@${parts[1]}`;
const FALLBACK = "Email appears here when JavaScript is on. You can also find me on GitHub.";

afterEach(() => vi.unstubAllGlobals());

describe("ObfuscatedEmail", () => {
  it("server output has fallback text, no address and no mailto", () => {
    const html = renderToString(<ObfuscatedEmail parts={parts} />);
    expect(html).not.toContain(address);
    expect(html).not.toContain("mailto:");
    expect(html).toContain(FALLBACK);
  });

  it("shows a mailto link and Copy email button after mount", async () => {
    render(<ObfuscatedEmail parts={parts} />);
    const link = await screen.findByRole("link", { name: address });
    expect(link).toHaveAttribute("href", `mailto:${address}`);
    expect(screen.getByRole("button", { name: "Copy email" })).toBeInTheDocument();
    expect(screen.queryByText(FALLBACK)).not.toBeInTheDocument();
  });

  it("copies the address and confirms in a polite live region", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    render(<ObfuscatedEmail parts={parts} />);
    fireEvent.click(await screen.findByRole("button", { name: "Copy email" }));
    expect(writeText).toHaveBeenCalledWith(address);
    const status = await screen.findByText("Copied");
    expect(status.closest("[aria-live='polite']")).not.toBeNull();
  });

  it("shows a failure message when the clipboard rejects", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("denied"));
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    render(<ObfuscatedEmail parts={parts} />);
    fireEvent.click(await screen.findByRole("button", { name: "Copy email" }));
    await waitFor(() =>
      expect(screen.getByText("Copy failed — select the address instead")).toBeInTheDocument(),
    );
  });

  it("shows the failure message when the clipboard API is unavailable", async () => {
    vi.stubGlobal("navigator", { ...navigator, clipboard: undefined });
    render(<ObfuscatedEmail parts={parts} />);
    fireEvent.click(await screen.findByRole("button", { name: "Copy email" }));
    expect(
      await screen.findByText("Copy failed — select the address instead"),
    ).toBeInTheDocument();
  });
});
