import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Header from "../Header";
import siteData from "@/data/siteData.json";

describe("Header", () => {
  it("renders logo and navigation links", () => {
    render(<Header />);
    
    // Verifica se a logo (texto) está presente
    expect(screen.getAllByText("KliniK").length).toBeGreaterThan(0);

    // Verifica se os links de desktop estão presentes
    siteData.navigation.forEach((item) => {
      expect(screen.getAllByText(item.label).length).toBeGreaterThan(0);
    });

    // Verifica se o botão CTA está presente
    expect(screen.getAllByText("Agendar Consulta").length).toBeGreaterThan(0);
  });

  it("toggles mobile menu", () => {
    render(<Header />);
    
    // Encontra o botão do menu hamburger
    const menuButton = screen.getByRole("button", { name: /Abrir menu/i });
    expect(menuButton).toBeInTheDocument();

    // Menu deve estar oculto inicialmente (max-h-0 ou opacity-0)
    const mobileMenu = document.getElementById("mobile-menu");
    expect(mobileMenu).toHaveClass("opacity-0");

    // Clica para abrir
    fireEvent.click(menuButton);
    expect(mobileMenu).toHaveClass("opacity-100");

    // Clica para fechar
    fireEvent.click(menuButton);
    expect(mobileMenu).toHaveClass("opacity-0");
  });
});
