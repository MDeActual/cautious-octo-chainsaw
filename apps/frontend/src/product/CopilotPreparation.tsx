import type { Language } from "./model";

const checks = [
  ["Identity and multifactor authentication", "Identité et authentification multifacteur"],
  ["Access policies and privileged accounts", "Politiques d’accès et comptes privilégiés"],
  ["Data access, oversharing and sensitivity labels", "Accès aux données, partage excessif et étiquettes de confidentialité"],
  ["Audit logging and retention", "Journalisation et conservation des journaux"],
  ["Licensing and deployment requirements", "Licences et exigences de déploiement"],
] as const;

/** Guidance only: no inference from absent telemetry and no readiness,
 * risk reduction, sales rank or prerequisite status asserted. */
export default function CopilotPreparation({ lang }: { lang: Language }) {
  const t = (en: string, fr: string) => lang === "en" ? en : fr;
  return (
    <section className="sp-panel" aria-labelledby="copilot-prep-title">
      <h2 id="copilot-prep-title">{t("Preparing for Microsoft 365 Copilot", "Se préparer à Microsoft 365 Copilot")}</h2>
      <p className="sp-notice">{t(
        "Not assessed. The Secure Score evidence does not establish Copilot readiness. Review these topics with your IT team; this is guidance, not a complete prerequisite list or certification.",
        "Non évalué. Les données du Secure Score ne permettent pas d’établir l’état de préparation à Copilot. Examinez ces sujets avec votre équipe TI; il s’agit de conseils, et non d’une liste exhaustive des prérequis ou d’une certification."
      )}</p>
      <ul className="sp-list">
        {checks.map(([en, fr]) => <li key={en}>{t(en, fr)}</li>)}
      </ul>
      <a href="https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-requirements" target="_blank" rel="noreferrer">
        {t("Consult Microsoft’s current requirements", "Consulter les exigences actuelles de Microsoft")} ↗
      </a>
      <details className="sp-control">
        <summary>{t("AI and evidence transparency", "Transparence de l’IA et des données")}</summary>
        <p>{t(
          "This guidance is predefined. No AI model generates a readiness score, and no assessment data is sent to an AI service for this checklist.",
          "Ces conseils sont prédéfinis. Aucun modèle d’IA ne génère un score de préparation et aucune donnée d’évaluation n’est envoyée à un service d’IA pour cette liste."
        )}</p>
      </details>
    </section>
  );
}
