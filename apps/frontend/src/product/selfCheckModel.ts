import type { Language } from "./model";

type Localized = Record<Language, string>;
export type Answer = "yes" | "partial" | "no" | "unknown";
export type Question = {
  id: string;
  question: Localized;
  action: Localized;
};

// Adapted from the discovery questions in ai-shield-forward (ffd1434b).
// These are discussion prompts, not a CIS assessment or a Microsoft score.
export const questions: readonly Question[] = [
  {
    id: "admin-mfa",
    question: {
      en: "Is multifactor authentication required for every administrator?",
      fr: "L’authentification multifacteur est-elle exigée pour chaque administrateur?",
    },
    action: {
      en: "Ask your IT provider to verify administrator authentication policies and coverage.",
      fr: "Demandez à votre fournisseur TI de vérifier les politiques d’authentification et leur couverture pour les administrateurs.",
    },
  },
  {
    id: "access-review",
    question: {
      en: "Does someone regularly review and remove unnecessary access?",
      fr: "Une personne révise-t-elle régulièrement les accès et retire-t-elle ceux qui ne sont plus nécessaires?",
    },
    action: {
      en: "Identify the access owner and review unnecessary privileges and inactive accounts.",
      fr: "Identifiez le responsable des accès et révisez les privilèges inutiles et les comptes inactifs.",
    },
  },
  {
    id: "device-protection",
    question: {
      en: "Are work devices protected and kept up to date?",
      fr: "Les appareils de travail sont-ils protégés et maintenus à jour?",
    },
    action: {
      en: "Ask IT to confirm endpoint protection and update coverage on work devices.",
      fr: "Demandez à l’équipe TI de confirmer la protection et la couverture des mises à jour des appareils.",
    },
  },
  {
    id: "data-sharing",
    question: {
      en: "Are sensitive information and external sharing permissions reviewed?",
      fr: "Les renseignements sensibles et les autorisations de partage externe sont-ils révisés?",
    },
    action: {
      en: "Review sensitive information handling and external sharing with the data owner.",
      fr: "Révisez le traitement des renseignements sensibles et le partage externe avec leur responsable.",
    },
  },
  {
    id: "response",
    question: {
      en: "Is there a named person and a documented process for security incidents?",
      fr: "Y a-t-il une personne désignée et une procédure documentée en cas d’incident de sécurité?",
    },
    action: {
      en: "Confirm who receives security alerts and who coordinates incident response.",
      fr: "Confirmez qui reçoit les alertes de sécurité et qui coordonne les interventions.",
    },
  },
];

export type Answers = Partial<Record<string, Answer>>;
export type Review = { question: Question; state: "review" | "verify" | "reported" };
export function reviewQuestions(answers: Answers): Review[] {
  return questions.map((question): Review => {
    const answer = answers[question.id];
    return {
      question,
      state: answer === "yes" ? "reported" : answer === "no" || answer === "partial" ? "review" : "verify",
    };
  });
}
