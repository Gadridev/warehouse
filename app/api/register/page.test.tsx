import RegisterPage from "@/app/register/page";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Mock ديال useRouter — next/navigation
const pushMock = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

// Mock ديال fetch global
global.fetch = jest.fn();

describe("RegisterForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("affiche une erreur si les mots de passe ne correspondent pas", async () => {
    const user = userEvent.setup();
    render(<RegisterPage />);

    await user.type(screen.getByLabelText(/nom complet/i), "Mohamed Gadri");
    await user.type(screen.getByLabelText(/adresse email/i), "mohamed@example.com");
    await user.type(screen.getByLabelText(/^mot de passe/i), "test1234");
    await user.type(screen.getByLabelText(/confirmation/i), "different5678");

    await user.click(screen.getByRole("button", { name: /créer mon compte/i }));

    expect(
      await screen.findByText(/les mots de passe ne correspondent pas/i)
    ).toBeInTheDocument();

    // تأكد أن fetch ماتصيفطش أصلا (لأن validation فـ client توقفات قبل)
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("soumet le formulaire et redirige vers /login en cas de succès", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ message: "Compte créé avec succès" }),
    });

    const user = userEvent.setup();
    render(<RegisterPage />);

    await user.type(screen.getByLabelText(/nom complet/i), "Mohamed Gadri");
    await user.type(screen.getByLabelText(/adresse email/i), "mohamed@example.com");
    await user.type(screen.getByLabelText(/^mot de passe/i), "test1234");
    await user.type(screen.getByLabelText(/confirmation/i), "test1234");

    await user.click(screen.getByRole("button", { name: /créer mon compte/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        "/api/register",
        expect.objectContaining({ method: "POST" })
      );
    });

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith("/login");
    });
  });

  it("affiche le message d'erreur du serveur (ex: email déjà utilisé)", async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      json: async () => ({ error: "Cette adresse email est déjà utilisée." }),
    });

    const user = userEvent.setup();
    render(<RegisterPage />);

    await user.type(screen.getByLabelText(/nom complet/i), "Mohamed Gadri");
    await user.type(screen.getByLabelText(/adresse email/i), "mohamed@example.com");
    await user.type(screen.getByLabelText(/^mot de passe/i), "test1234");
    await user.type(screen.getByLabelText(/confirmation/i), "test1234");

    await user.click(screen.getByRole("button", { name: /créer mon compte/i }));

    expect(
      await screen.findByText(/cette adresse email est déjà utilisée/i)
    ).toBeInTheDocument();
  });
});