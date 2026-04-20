import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Contact from "../Contact";
import siteData from "@/data/siteData.json";

describe("Contact", () => {
  it("renders all form fields", () => {
    render(<Contact />);
    
    const { fields } = siteData.contact;

    expect(screen.getByLabelText(new RegExp(fields.name, "i"))).toBeInTheDocument();
    expect(screen.getByLabelText(new RegExp(fields.email, "i"))).toBeInTheDocument();
    expect(screen.getByLabelText(new RegExp(fields.city, "i"))).toBeInTheDocument();
    expect(screen.getByLabelText(new RegExp(fields.state, "i"))).toBeInTheDocument();
  });

  it("shows success message on submit", async () => {
    render(<Contact />);
    
    // Preenche o formulário
    fireEvent.change(screen.getByLabelText(/nome/i), { target: { value: "João Silva" } });
    fireEvent.change(screen.getByLabelText(/e-mail/i), { target: { value: "joao@teste.com" } });
    fireEvent.change(screen.getByLabelText(/cidade/i), { target: { value: "São Paulo" } });
    fireEvent.change(screen.getByLabelText(/estado/i), { target: { value: "SP" } });

    // Envia o formulário
    fireEvent.submit(screen.getByRole("button", { name: /enviar mensagem/i }));

    // Verifica se a mensagem de sucesso aparece
    await waitFor(() => {
      expect(screen.getByText("Sucesso!")).toBeInTheDocument();
      expect(screen.getByText(siteData.contact.successMessage)).toBeInTheDocument();
    });
  });
});
