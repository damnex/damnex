import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { App } from "@/App";

describe("DAMNEX studio application", () => {
  it("renders the hero headline and main sections", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/IDEAS DESERVE/i);
    expect(screen.getByText(/THOUGHTFULLY/i)).toBeInTheDocument();
    expect(screen.getByText(/THREE DISCIPLINES\./i)).toBeInTheDocument();
    expect(screen.getByText(/SHARING WHAT WE BUILD\./i)).toBeInTheDocument();
    expect(screen.getByTitle("DAMNEX Workshop Post 1")).toHaveAttribute(
      "src",
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7478672892830896128?collapsed=1",
    );
    expect(screen.getByTitle("DAMNEX Workshop Post 2")).toHaveAttribute(
      "src",
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7538248846771003392?collapsed=1",
    );
    expect(screen.getByTitle("DAMNEX Workshop Post 3")).toHaveAttribute(
      "src",
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7541441356125224960?collapsed=1",
    );
    expect(screen.getByRole("link", { name: /INVITE US FOR A SESSION/i })).toHaveAttribute(
      "href",
      "#contact",
    );
    expect(screen.getByText(/06 —/)).toBeInTheDocument();
    expect(screen.getByText(/08 —/)).toBeInTheDocument();
    expect(screen.getByText(/09 —/)).toBeInTheDocument();
    expect(screen.getByText(/Tiruchirappalli, Tamil Nadu, India/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "damnex.tech@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:damnex.tech@gmail.com",
    );
    expect(screen.getByText(/© 2026 Damnex\. All rights reserved\./i)).toBeInTheDocument();
    expect(screen.getByText(/DHEENADHAYALAN M\./i)).toBeInTheDocument();
    const linkedInLinks = screen.getAllByRole("link", { name: /LinkedIn/i });
    expect(linkedInLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of linkedInLinks) {
      expect(link).toHaveAttribute(
        "href",
        "https://www.linkedin.com/in/dheenadhayalan-muruganantham/",
      );
    }
    expect(screen.getByRole("link", { name: /More — open Dheenadhayalan portfolio/i })).toHaveAttribute(
      "href",
      "https://dheenadhayalan.damnex.online/",
    );
    expect(screen.queryByText(/FIG\. 01/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/IDEAS IN MOTION/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Discover DAMNEX/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/SCROLL TO EXPLORE/i)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Start a project/i })).toBeInTheDocument();
  });

  it("switches project categories and navigates slides", () => {
    render(<App />);

    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent("Spectra3DHub");
    expect(screen.getByRole("link", { name: /Visit live site/i })).toHaveAttribute(
      "href",
      "https://www.spectra-3d-hub.in/",
    );

    fireEvent.click(screen.getByRole("button", { name: "Next project" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Meenus Beauty Parlour");

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Spica Lighting");

    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Meenus Beauty Parlour");

    fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Spectra3DHub");

    fireEvent.click(screen.getByRole("button", { name: /View Spica Lighting/i }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Spica Lighting");

    fireEvent.click(screen.getByRole("tab", { name: "R&D projects" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("DairyFusion");
  });

  it("selects exact project when clicking R&D or Creative Work links", () => {
    render(<App />);

    const syncLink = screen.getByRole("link", { name: /Syncronize/i });
    fireEvent.click(syncLink);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Syncronize");

    const spicaLink = screen.getByRole("link", { name: /03\s*Spica Lighting/i });
    fireEvent.click(spicaLink);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Spica Lighting");
  });

  it("opens and submits the WhatsApp quote dialog", () => {
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /Let’s talk/i }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Alex Mercer"), {
      target: { value: "Jordan Lee" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Tell us about your idea/i), {
      target: { value: "Exploring an embedded IoT and web dashboard concept." },
    });

    fireEvent.click(screen.getByRole("button", { name: /Get Quote on WhatsApp/i }));
    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining("https://wa.me/919042492190?text="),
      "_blank",
      "noopener,noreferrer",
    );
    expect(screen.getByText(/Quote ready for Jordan Lee/i)).toBeInTheDocument();
    openSpy.mockRestore();
  });

  it("toggles the mobile navigation drawer", () => {
    render(<App />);

    const toggle = screen.getByRole("button", { name: /Open navigation/i });
    fireEvent.click(toggle);

    expect(screen.getByRole("navigation", { name: /Mobile navigation/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Close navigation/i }));
    expect(
      screen.queryByRole("navigation", { name: /Mobile navigation/i }),
    ).not.toBeInTheDocument();
  });

  it("renders standalone /privacy and /terms routes with Back to Home", () => {
    window.history.pushState({}, "", "/privacy");
    const { unmount } = render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByText(/do not sell or rent user data/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to Home/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "damnex.tech@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:damnex.tech@gmail.com",
    );
    unmount();

    window.history.pushState({}, "", "/terms");
    const termsView = render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: "Terms of Service" })).toBeInTheDocument();
    expect(screen.getByText(/intellectual property of Damnex/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Back to Home/i })).toHaveAttribute("href", "/");
    termsView.unmount();

    window.history.pushState({}, "", "/");
  });

  it("opens Privacy Policy and Terms of Service modals from footer", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Privacy Policy" }));
    expect(screen.getByRole("dialog", { name: "Privacy Policy" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close Privacy Policy" }));

    fireEvent.click(screen.getByRole("button", { name: "Terms of Service" }));
    expect(screen.getByRole("dialog", { name: "Terms of Service" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close Terms of Service" }));
  });
});
