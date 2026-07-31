import { registerSchema } from "./auth";

describe("registerSchema", () => {
  const validData = {
    name: "Mohamed Gadri",
    email: "mohamed@example.com",
    password: "test1234",
    confirmPassword: "test1234",
  };

  it("accepte des données valides", () => {
    const result = registerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("refuse un nom trop court (< 3 caractères)", () => {
    const result = registerSchema.safeParse({ ...validData, name: "Mo" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/au moins 3 caractères/);
    }
  });

  it("refuse un email invalide", () => {
    const result = registerSchema.safeParse({ ...validData, email: "pas-un-email" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/invalide/);
    }
  });

  it("refuse un mot de passe trop court (< 8 caractères)", () => {
    const result = registerSchema.safeParse({
      ...validData,
      password: "abc123",
      confirmPassword: "abc123",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/au moins 8 caractères/);
    }
  });

  it("refuse si password et confirmPassword ne correspondent pas", () => {
    const result = registerSchema.safeParse({
      ...validData,
      confirmPassword: "differentPassword",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/ne correspondent pas/);
      expect(result.error.issues[0].path).toContain("confirmPassword");
    }
  });
});