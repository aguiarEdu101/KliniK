import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "./App";
import siteData from "@/data/siteData.json";

describe("App Layout", () => {
  it("renders all main sections", () => {
    render(<App />);

    // Verifica presença de seções chave (pelo conteúdo de dados estáticos)
    expect(screen.getByRole("heading", { name: /Agende sua consulta/i })).toBeInTheDocument();
    expect(screen.getAllByText(siteData.about.title).length).toBeGreaterThan(0);
    expect(screen.getAllByText(siteData.howItWorks.title).length).toBeGreaterThan(0);
    expect(screen.getAllByText(siteData.testimonials.title).length).toBeGreaterThan(0);
    expect(screen.getAllByText(siteData.team.title).length).toBeGreaterThan(0);
    expect(screen.getAllByText(siteData.contact.title).length).toBeGreaterThan(0);
  });
});
