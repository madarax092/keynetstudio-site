import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Projects } from "./Projects";
import { site } from "@/content/site";

describe("Projects", () => {
  it("renders section id, h2 and no img without screenshots", () => {
    const { container } = render(<Projects projects={site.projects} />);
    expect(container.querySelector("section")).toHaveAttribute("id", "projects");
    expect(screen.getByRole("heading", { level: 2, name: "Projects" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "KiloTap" })).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("In progress")).toBeInTheDocument();
    expect(screen.queryByText("Screenshots coming soon")).toBeNull();
    expect(screen.getByRole("heading", { level: 3, name: "KeyNetStudio portfolio" })).toBeInTheDocument();
    expect(screen.getByText("Shipped")).toBeInTheDocument();
  });

  it("repo link is safe and exact", () => {
    render(<Projects projects={site.projects} />);
    const [link, link2] = screen.getAllByRole("link", { name: /github/i });
    expect(link2).toHaveAttribute("href", "https://github.com/madarax092/keynetstudio-site");
    expect(link).toHaveAttribute("href", "https://github.com/madarax092/kilotap");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveAccessibleName(/new tab/i);
  });

  it("renders a screenshot img with alt when provided", () => {
    const p = { ...site.projects[0], screenshots: [{ src: "/s1.png", alt: "Booking screen" }] };
    const { container } = render(<Projects projects={[p]} />);
    const img = screen.getByAltText("Booking screen");
    expect(img).toHaveAttribute("loading", "lazy");
    expect(img).toHaveAttribute("width");
    expect(img).toHaveAttribute("height");
    expect(container.querySelectorAll("img")).toHaveLength(1);
    expect(screen.queryByText("Screenshots coming soon")).toBeNull();
  });

  it("shows the KiloTap diagram with a text alternative and only confirmed labels", () => {
    render(<Projects projects={[site.projects[0]]} />);
    const diagram = screen.getByRole("img", { name: /KiloTap/ });
    expect(diagram).toHaveAccessibleName(/sellers book scrap pickups/i);
    expect(diagram).toHaveAccessibleName(/Firebase/);
    expect(diagram).toHaveAccessibleName(/Flutter/);
    expect(diagram.textContent).toContain("Seller app");
    expect(diagram.textContent).toContain("Firebase");
    expect(diagram.textContent).toContain("Buyer / collector app");
    expect(screen.getByText("In progress")).toBeInTheDocument();
  });

  it("shows a wordmark badge (no diagram) for the portfolio project", () => {
    render(<Projects projects={[site.projects[1]]} />);
    expect(screen.getByRole("img", { name: "KeyNetStudio" })).toBeInTheDocument();
    expect(screen.queryByText("Seller app")).toBeNull();
  });

  it("defaults to the badge visual when none is set", () => {
    const p = { ...site.projects[1], visual: undefined };
    render(<Projects projects={[p]} />);
    expect(screen.getByRole("img", { name: "KeyNetStudio" })).toBeInTheDocument();
  });
});
