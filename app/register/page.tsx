"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "@/components/AuthShell";
import { TicketCard } from "@/components/ui/TicketCard";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";

export default function RegisterPage() {
  const router = useRouter();

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (formValues.password !== formValues.confirmPassword) {
      setErrorMessage("Les mots de passe ne correspondent pas");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || "Une erreur est survenue.");
        return;
      }

      // نجاح → نمشيو لصفحة login
      router.push("/login");
    } catch (err) {
      setErrorMessage("Impossible de contacter le serveur.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Nouvel accès"
      title="Créer un compte"
      subtitle="Enregistrez un nouvel utilisateur du dock."
      footer={
        <>
          Déjà un compte ?{" "}
          <Link href="/login" className="text-hazard-500 hover:text-hazard-400">
            Se connecter →
          </Link>
        </>
      }
    >
      <TicketCard ticketNo="WH-REG-01">
        <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
          {errorMessage && (
            <AlertBanner tone="caution">{errorMessage}</AlertBanner>
          )}

          <Field
            label="Nom complet"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Mohamed Gadri"
            hint="min. 3 caractères"
            value={formValues.name}
            onChange={handleChange}
            required
            minLength={3}
          />

          <Field
            label="Adresse email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="prenom.nom@entrepot.com"
            value={formValues.email}
            onChange={handleChange}
            required
          />

          <Field
            label="Mot de passe"
            type="password"
            name="password"
            autoComplete="new-password"
            placeholder="••••••••"
            hint="min. 8 caractères"
            value={formValues.password}
            onChange={handleChange}
            required
            minLength={8}
          />

          <Field
            label="Confirmation du mot de passe"
            type="password"
            name="confirmPassword"
            autoComplete="new-password"
            placeholder="••••••••"
            value={formValues.confirmPassword}
            onChange={handleChange}
            required
            minLength={8}
          />

          <Button type="submit" fullWidth className="mt-2" disabled={isSubmitting}>
            {isSubmitting ? "Création en cours..." : "Créer mon compte"}
          </Button>
        </form>
      </TicketCard>
    </AuthShell>
  );
}