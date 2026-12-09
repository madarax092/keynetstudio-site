import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("badge renders an img named KeyNetStudio with no <text>", () => {
    const { container } = render(<Logo variant="badge" />);
    const img = screen.getByRole("img", { name: "KeyNetStudio" });
    expect(img.tagName.toLowerCase()).toBe("svg");
    expect(container.querySelector("text")).toBeNull();
    expect(container.querySelectorAll("path").length).toBeGreaterThan(0);
  });

  it("lockup renders an img named KeyNetStudio with no <text>", () => {
    const { container } = render(<Logo variant="lockup" />);
    expect(screen.getByRole("img", { name: "KeyNetStudio" })).toBeInTheDocument();
    expect(container.querySelector("text")).toBeNull();
  });

  it("uses default heights of 92 (badge) and 56 (lockup)", () => {
    render(<Logo variant="badge" />);
    render(<Logo variant="lockup" />);
    const [badge, lockup] = screen.getAllByRole("img", { name: "KeyNetStudio" });
    expect(badge).toHaveAttribute("height", "92");
    expect(lockup).toHaveAttribute("height", "56");
  });

  it("size prop sets the rendered height and keeps the aspect ratio", () => {
    render(<Logo variant="badge" size={40} />);
    const svg = screen.getByRole("img", { name: "KeyNetStudio" });
    expect(svg).toHaveAttribute("height", "40");
    expect(svg).toHaveAttribute("width", "40");
  });

  it("uses explicit palette colours, not currentColor", () => {
    const { container } = render(<Logo variant="lockup" />);
    expect(container.innerHTML).not.toMatch(/currentColor/i);
    expect(container.innerHTML.toLowerCase()).toContain("#efebe4");
    expect(container.innerHTML.toLowerCase()).toContain("#c4a574");
  });
});
