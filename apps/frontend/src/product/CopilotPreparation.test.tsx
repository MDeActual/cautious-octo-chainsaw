import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import CopilotPreparation from "./CopilotPreparation";

describe("Copilot preparation and AI transparency", () => {
  it("does not assert readiness, evidence collection or AI-generated scores", () => {
    const html = renderToStaticMarkup(<CopilotPreparation lang="en" />);
    expect(html).toContain("Not assessed.");
    expect(html).toContain("does not establish Copilot readiness");
    expect(html).toContain("No AI model generates a readiness score");
    expect(html).toContain("no assessment data is sent to an AI service");
    expect(html).not.toContain("100%");
    expect(html).not.toContain("Hot");
  });
  it("renders French Canadian guidance and the source link", () => {
    const html = renderToStaticMarkup(<CopilotPreparation lang="fr" />);
    expect(html).toContain("Non évalué.");
    expect(html).toContain("Licences et exigences de déploiement");
    expect(html).toContain("Transparence de l’IA et des données");
    expect(html).toContain("microsoft-365-copilot-requirements");
  });
});
