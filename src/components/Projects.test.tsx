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
    expect(screen.getByText("Screenshots coming soon")).toBeInTheDocument();
  });

  it("repo link is safe and exact", () => {
    render(<Projects projects={site.projects} />);
    const link = screen.getByRole("link", { name: /github/i });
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
});
