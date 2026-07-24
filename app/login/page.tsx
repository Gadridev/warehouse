"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { AuthShell } from "@/components/AuthShell";
import { TicketCard } from "@/components/ui/TicketCard";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";

export default function LoginPage() {
  const router = useRouter();

  const [formValues, setFormValues] = useState({ email: "", password: "" });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
     
      const result = await signIn("credentials", {
        email: formValues.email,
        password: formValues.password,
        redirect: false,
      });

      if (result?.error) {
       
        setErrorMessage(result.error);
        return;
      }

      if (result?.ok) {
        router.push("/dashboard");
        router.refresh(); 
      }
    } catch (err) {
      setErrorMessage("Impossible de contacter le serveur.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Terminal d'accès"
      title="Connexion"
      subtitle="Identifiez-vous pour accéder à votre entrepôt."
      footer={
        <>
          Pas encore de compte ?{" "}
          <Link href="/register" className="text-hazard-500 hover:text-hazard-400">
            Créer un accès →
          </Link>
        </>
      }
    >
      <TicketCard ticketNo="WH-LOGIN-01">
        <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
          {errorMessage && (
            <AlertBanner tone="caution">{errorMessage}</AlertBanner>
          )}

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
            autoComplete="current-password"
            placeholder="••••••••"
            value={formValues.password}
            onChange={handleChange}
            required
          />

          <Button type="submit" fullWidth className="mt-2" disabled={isSubmitting}>
            {isSubmitting ? "Connexion..." : "Se connecter"}
          </Button>
        </form>
      </TicketCard>
    </AuthShell>
  );
}