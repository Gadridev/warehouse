import { TicketCard } from "@/components/ui/TicketCard";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { UpcomingModuleCard } from "@/components/ui/UpcomingModuleCard";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4 border-b border-steel-700 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="wh-label mb-2 text-hazard-500">Espace privé</p>
          <h1 className="font-display text-3xl uppercase leading-none tracking-[0.01em] text-paper-50 sm:text-4xl">
            Bienvenue, {session.user.name.split(" ")[0]}
          </h1>
          <p className="mt-3 max-w-md text-sm text-concrete-300">
            Vous êtes connecté au terminal du dock. La gestion des produits et
            du stock arrive dans les prochains sprints.
          </p>
        </div>
        <StatusPill label="En poste" tone="go" />
      </section>

      <section>
        <TicketCard ticketNo={session.user.id}>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="wh-label mb-1">Nom complet</dt>
                <dd className="font-display text-lg uppercase tracking-[0.02em] text-paper-50">
                  {session.user.name}
                </dd>
              </div>
              <div>
                <dt className="wh-label mb-1">Adresse email</dt>
                <dd className="font-mono text-sm text-concrete-300">{session.user.email}</dd>
              </div>
              <div>
                <dt className="wh-label mb-1">Rôle</dt>
                <dd className="font-mono text-sm text-concrete-300">Opérateur</dd>
              </div>
            </dl>

            <div className="wh-perforation hidden w-px self-stretch sm:block" />

            <div className="flex shrink-0 flex-col gap-2 sm:items-end">
              <Button variant="danger">Déconnexion</Button>
              <p className="text-right text-[11px] text-concrete-500">
                Termine la session en cours
              </p>
            </div>
          </div>
        </TicketCard>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-lg uppercase tracking-[0.03em] text-paper-50">
            Modules à venir
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <UpcomingModuleCard
            index="01"
            title="Produits"
            description="Créer, modifier et classer les produits de l'entrepôt par catégorie."
          />
          <UpcomingModuleCard
            index="02"
            title="Stock"
            description="Suivre les niveaux de stock et les seuils d'alerte en temps réel."
          />
          <UpcomingModuleCard
            index="03"
            title="Mouvements"
            description="Historique des entrées et sorties de marchandises."
          />
        </div>
      </section>
    </div>
  );
}