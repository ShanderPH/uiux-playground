export type LumioMessage = { role: "user" | "assistant"; content: string };
export interface LumioAdapter {
  send(messages: readonly LumioMessage[], options: { signal: AbortSignal }): AsyncIterable<string>;
}

const answers = [
  "Vamos por partes. Separe sua revisão em dois blocos curtos. Entre eles, tente explicar de memória o que acabou de estudar. Depois, volte às questões que ainda precisam de atenção.",
  "Antes de reler o comentário, identifique a pista que mudou sua escolha. Explique por que descartou a alternativa mais parecida com a sua. Posso ajudar você a organizar esse raciocínio.",
  "Escolha dois erros de hoje e transforme cada um em uma pergunta curta. Comece a próxima sessão respondendo às duas sem consultar o material. Um próximo passo possível já faz diferença.",
];

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    signal.throwIfAborted();
    const abort = () => { clearTimeout(timer); reject(new DOMException("Cancelado", "AbortError")); };
    const timer = setTimeout(() => { signal.removeEventListener("abort", abort); resolve(); }, ms);
    signal.addEventListener("abort", abort, { once: true });
  });
}

/** Local only. `simular erro` provides an explicit, repeatable preview fixture. */
export function createMockLumioAdapter({ initialDelay = 650, chunkDelay = 65 }: { initialDelay?: number; chunkDelay?: number } = {}): LumioAdapter { return {
  async *send(messages, { signal }) {
    await wait(initialDelay, signal);
    const question = messages.at(-1)?.content.toLocaleLowerCase("pt-BR") ?? "";
    if (question.includes("simular erro")) throw new Error("Falha simulada");
    const answer = answers[question.includes("difícil") ? 1 : question.includes("próximo") ? 2 : 0];
    for (const word of answer.split(" ")) {
      await wait(chunkDelay, signal);
      yield `${word} `;
    }
  },
}; }

export const mockLumioAdapter = createMockLumioAdapter();
