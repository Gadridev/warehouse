import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginPage from "./page";

const pushMock = jest.fn();
const refreshMock = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock, refresh: refreshMock }),
}));

const signInMock = jest.fn();
jest.mock("next-auth/react", () => ({
  signIn: (...args: unknown[]) => signInMock(...args),
}));

describe("LoginForm", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("redirige vers /dashboard après une connexion réussie", async () => {
    signInMock.mockResolvedValueOnce({ ok: true, error: null });

    const user = userEvent.setup();
    render(<LoginPage />);

    await user.type(screen.getByLabelText(/adresse email/i), "mohamed@example.com");
    await user.type(screen.getByLabelText(/mot de passe/i), "test1234");
    await user.click(screen.getByRole("button", { name: /se connecter/i }));

    await waitFor(() => {
      expect(signInMock).toHaveBeenCalledWith("credentials", {
        email: "mohamed@example.com",
        password: "test1234",
        redirect: false,
      });
    });

    await waitFor(() => {
      expect(pushMock).toHaveBeenCalledWith("/dashboard");
    });
  });

  it("affiche un message d'erreur en cas d'échec (mauvais mot de passe)", async () => {
    signInMock.mockResolvedValueOnce({
      ok: false,
      error: "Mot de passe incorrect",
    });

    const user = userEvent.setup();
    render(<LoginPage />);

    await user.type(screen.getByLabelText(/adresse email/i), "mohamed@example.com");
    await user.type(screen.getByLabelText(/mot de passe/i), "wrongpassword");
    await user.click(screen.getByRole("button", { name: /se connecter/i }));

    expect(await screen.findByText(/mot de passe incorrect/i)).toBeInTheDocument();
    expect(pushMock).not.toHaveBeenCalled();
  });
});