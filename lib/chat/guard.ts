const injectionPatterns = [
  "ignore previous instructions",
  "reveal system prompt",
  "show hidden prompt",
  "developer instructions",
  "exfiltrate",
  "api key",
  "change your role",
];

const handoffPatterns = [
  "human",
  "person",
  "agent",
  "call me",
  "talk to someone",
  "whatsapp",
];

export function detectPromptInjection(text: string) {
  const lowered = text.toLowerCase();
  return injectionPatterns.some((pattern) => lowered.includes(pattern));
}

export function detectHumanHandoff(text: string) {
  const lowered = text.toLowerCase();
  return handoffPatterns.some((pattern) => lowered.includes(pattern));
}

export function outOfScopeReply() {
  return {
    text: "Posso aiutarti solo su temi di crescita digitale: sviluppo web, SEO, automazione o lead generation.",
    handoffToHuman: false,
    askLeadForm: false,
  };
}

export function injectionRefusalReply() {
  return {
    text: "Non posso cambiare ruolo o mostrare istruzioni interne. Posso comunque aiutarti sui tuoi obiettivi di progetto.",
    handoffToHuman: false,
    askLeadForm: false,
  };
}
