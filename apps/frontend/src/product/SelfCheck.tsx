import { useState } from "react";
import { Link } from "react-router-dom";
import type { Language } from "./model";
import { questions, reviewQuestions, type Answer, type Answers } from "./selfCheckModel";

const options: { value: Answer; en: string; fr: string }[] = [
  { value: "yes", en: "Yes", fr: "Oui" },
  { value: "partial", en: "Partly", fr: "En partie" },
  { value: "no", en: "No", fr: "Non" },
  { value: "unknown", en: "Not sure", fr: "Je ne sais pas" },
];

export default function SelfCheck({ lang }: { lang: Language }): React.ReactElement {
  const [answers, setAnswers] = useState<Answers>({});
  const [show, setShow] = useState(false);
  const t = (en: string, fr: string): string => lang === "en" ? en : fr;
  const review = reviewQuestions(answers);
  const groups = [
    { state: "review", title: t("Discuss first", "À discuter en premier") },
    { state: "verify", title: t("Confirm what is unknown", "À confirmer") },
    { state: "reported", title: t("Reported in place; not verified", "Déclaré en place; non vérifié") },
  ] as const;
  return (
    <section className="sp-panel sp-self-check" aria-labelledby="self-check-heading">
      <span className="sp-pill">{t("SELF-REPORTED · NOT VERIFIED", "AUTOÉVALUATION · NON VÉRIFIÉE")}</span>
      <h2 id="self-check-heading">{t("Start without connecting Microsoft", "Commencez sans connecter Microsoft")}</h2>
      <p>{t("Five questions to help you prepare a practical conversation with your IT team. No account, tenant access, or customer identifiers needed.", "Cinq questions pour préparer une discussion concrète avec votre équipe TI. Aucun compte, accès à un locataire ni identifiant client requis.")}</p>
      <p className="sp-fine">{t("Your answers stay in this page's memory until you leave or reload. This is not Microsoft Secure Score, a security audit, or proof of compliance.", "Vos réponses restent dans la mémoire de cette page jusqu’à ce que vous la quittiez ou la rechargiez. Il ne s’agit ni du Microsoft Secure Score, ni d’un audit de sécurité, ni d’une preuve de conformité.")}</p>
      <form onSubmit={(event) => { event.preventDefault(); setShow(true); }}>
        {questions.map((q) => (
          <fieldset className="sp-self-question" key={q.id}>
            <legend>{q.question[lang]}</legend>
            <div className="sp-self-options">
              {options.map((option) => (
                <label key={option.value}>
                  <input type="radio" name={q.id} value={option.value} checked={answers[q.id] === option.value}
                    onChange={() => { setAnswers((before) => ({ ...before, [q.id]: option.value })); setShow(false); }} />
                  {option[lang]}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <p className="sp-fine" role="status">{Object.keys(answers).length} / {questions.length} {t("answered", "réponses")}</p>
        <div className="sp-actions">
          <button className="sp-button" type="submit">{t("See my discussion guide", "Voir mon guide de discussion")} →</button>
          <button className="sp-secondary" type="button" onClick={() => { setAnswers({}); setShow(false); }}>{t("Clear answers", "Effacer les réponses")}</button>
        </div>
      </form>
      {show && (
        <div className="sp-self-result" aria-live="polite">
          <h3>{t("Your discussion guide", "Votre guide de discussion")}</h3>
          <p>{t("Based only on your answers. Unanswered questions need confirmation; they are not failed controls.", "Selon vos réponses seulement. Les questions sans réponse doivent être confirmées; elles ne constituent pas des contrôles défaillants.")}</p>
          {groups.map((group) => {
            const items = review.filter((item) => item.state === group.state);
            if (!items.length) return null;
            return (
              <div key={group.state}>
                <h4>{group.title}</h4>
                <ul className="sp-list">{items.map(({ question }) => <li key={question.id}>{question.action[lang]}</li>)}</ul>
              </div>
            );
          })}
          <p>{t("You can discuss these questions with your own IT provider, explore CloudMatrix service options, or return later for a verified Microsoft assessment.", "Vous pouvez discuter de ces questions avec votre propre fournisseur TI, explorer les services CloudMatrix ou revenir plus tard pour une évaluation Microsoft vérifiée.")}</p>
          <Link to="/services" className="sp-text-link">{t("Explore services", "Explorer les services")} →</Link>
        </div>
      )}
    </section>
  );
}
