import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Contact } from "./Contact";
import { site } from "@/content/site";

const address = `${site.links.emailParts[0]}@${site.links.emailParts[1]}`;

describe("Contact", () => {
  it("server output hides the address and mailto, shows fallback and GitHub", () => {
    const html = renderToString(<Contact />);
    expect(html).not.toContain(address);
    expect(html).not.toContain("mailto:");
    expect(html).toContain(
      "Email appears here when JavaScript is on. You can also find me on GitHub.",
    );
    expect(html).toContain('href="https://github.com/madarax092"');
  });

  it("is section#contact with an h2 Contact", () => {
    const { container } = render(<Contact />);
    const section = container.querySelector("section");
    expect(section).toHaveAttribute("id", "contact");
    expect(screen.getByRole("heading", { level: 2, name: "Contact" })).toBeInTheDocument();
    expect(section).toHaveAttribute("aria-labelledby");
  });

  it("reveals the mailto link and copy button after mount", async () => {
    render(<Contact />);
    const link = await screen.findByRole("link", { name: address });
    expect(link).toHaveAttribute("href", `mailto:${address}`);
    expect(screen.getByRole("button", { name: "Copy email" })).toBeInTheDocument();
  });

  it("GitHub link opens safely in a new tab with an accessible hint", () => {
    render(<Contact />);
    const gh = screen.getByRole("link", { name: /GitHub.*new tab/i });
    expect(gh).toHaveAttribute("href", site.links.github);
    expect(gh).toHaveAttribute("target", "_blank");
    expect(gh).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("omits LinkedIn when unset and never renders empty or undefined hrefs", () => {
    const { container } = render(<Contact links={{ ...site.links, linkedin: undefined }} />);
    expect(screen.queryByRole("link", { name: /LinkedIn/i })).not.toBeInTheDocument();
    container.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href");
      expect(href).toBeTruthy();
      expect(href).not.toContain("undefined");
    });
  });

  it("omits LinkedIn for an empty string and never renders an empty href", () => {
    const { container } = render(<Contact links={{ ...site.links, linkedin: "" }} />);
    expect(screen.queryByRole("link", { name: /LinkedIn/i })).not.toBeInTheDocument();
    container.querySelectorAll("a").forEach((a) => {
      expect(a.getAttribute("href")).toBeTruthy();
    });
  });

  it("renders LinkedIn when provided", () => {
    const url = "https://www.linkedin.com/in/example";
    render(<Contact links={{ ...site.links, linkedin: url }} />);
    const li = screen.getByRole("link", { name: /LinkedIn/i });
    expect(li).toHaveAttribute("href", url);
    expect(li).toHaveAttribute("rel", "noopener noreferrer");
    expect(li).toHaveAttribute("target", "_blank");
  });

  it("has no phone links or phone-like text and no form", () => {
    const { container } = render(<Contact />);
    expect(container.querySelector('a[href^="tel:"]')).toBeNull();
    expect(container.querySelector("form")).toBeNull();
    expect(container.textContent ?? "").not.toMatch(/\+?\d[\d\s().-]{8,}\d/);
  });

  it("has no Email me button in the server output (no-JS state)", () => {
    const html = renderToString(<Contact />);
    expect(html).not.toContain("Email me");
  });

  it("shows a primary Email me link with a prefilled subject after mount", async () => {
    render(<Contact />);
    const btn = await screen.findByRole("link", { name: "Email me" });
    expect(btn).toHaveAttribute(
      "href",
      `mailto:${address}?subject=Hello%20from%20your%20portfolio`,
    );
  });

  it("renders no CV link or availability line when unset", () => {
    const { container } = render(<Contact resume={null} availability={null} />);
    expect(screen.queryByRole("link", { name: /CV/i })).toBeNull();
    expect(container.textContent).not.toContain(site.availability ?? "Test availability line");
    expect(container.textContent).not.toContain("Test availability line");
  });

  it("shows the approved CV and availability from the site content by default", () => {
    render(<Contact />);
    expect(screen.getByRole("link", { name: "Download CV" })).toHaveAttribute("href", "/resume.pdf");
    expect(screen.getByText("Open to remote work, and to on-site roles around Davao City.")).toBeInTheDocument();
  });

  it("renders a CV link and availability line when set", () => {
    render(<Contact resume={{ href: "/cv.pdf" }} availability="Test availability line" />);
    expect(screen.getByRole("link", { name: "Download CV" })).toHaveAttribute("href", "/cv.pdf");
    expect(screen.getByText("Test availability line")).toBeInTheDocument();
  });

  it("uses a custom CV label when given", () => {
    render(<Contact resume={{ href: "/cv.pdf", label: "Resume (PDF)" }} />);
    expect(screen.getByRole("link", { name: "Resume (PDF)" })).toBeInTheDocument();
  });
});
