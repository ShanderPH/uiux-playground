# Lumio, o seu R++

React TypeScript, SVG e Motion. Sem Web Component, IA remota, telemetria, credenciais, armazenamento de mensagens ou dependências adicionais. O adaptador padrão responde localmente em PT-BR. A conversa vive apenas enquanto o diálogo estiver aberto; fechar aborta a resposta e descarta o histórico.

## Integração Frontend

O layout do segmento deve importar `@/styles/medlumen.css`, envolver o conteúdo em `.medlumen` e fornecer `--font-heading` e `--font-sans`. Títulos usam `var(--font-heading, Georgia, serif)` e o corpo usa `var(--font-sans)`. O escuro aceita `.dark .medlumen` ou `.medlumen.dark`; `data-theme="light"` permite isolar a prévia do tema do playground. A prévia usa Georgia como fallback temporário, até o layout Frontend fornecer as fontes finais.

```tsx
"use client";
import { useRef } from "react";
import { LumioAgent, LumioPortrait, type LumioAgentHandle } from "@/components/lumio";

export function SecaoLumio() {
  const agent = useRef<LumioAgentHandle>(null);
  return <>
    <LumioPortrait />
    <button onClick={event => agent.current?.open(event.currentTarget)}>
      Falar com o Lumio
    </button>
    {["Organizar minha revisão", "Revisar uma questão difícil", "Planejar o próximo estudo"].map(prompt =>
      <button key={prompt} onClick={event => agent.current?.open(event.currentTarget, { prompt })}>
        {prompt}
      </button>
    )}
    <LumioAgent ref={agent} />
  </>;
}
```

`LumioAgentHandle.open(trigger?, { prompt? })` abre uma nova conversa, parte do centro do acionador e restaura o foco a ele no fechamento. Com `prompt`, envia exatamente uma vez por acionamento. O agendamento cancelável após a montagem evita o envio na primeira passagem descartada dos efeitos de Strict Mode. `close()` fecha e cancela. Mantenha o acionador montado até o fechamento.

Também aceita `open`, `onOpenChange` e `sourceRef` para controle declarativo. Nesse modo, atualize `sourceRef.current` antes de abrir e implemente `onOpenChange` no pai. O adaptador pode ser substituído:

```ts
interface LumioAdapter {
  send(
    messages: readonly { role: "user" | "assistant"; content: string }[],
    options: { signal: AbortSignal },
  ): AsyncIterable<string>;
}
```

Cada string é um trecho incremental. O adaptador deve respeitar `signal` e lançar em falhas; a interface apresenta carregamento, resposta parcial, erro e cancelamento. O mock reserva a pergunta `simular erro` para testar recuperação. Integrações remotas futuras não fazem parte deste protótipo.

`createMockLumioAdapter({ initialDelay, chunkDelay })` permite fixtures locais de latência. O padrão usa 650 ms antes da resposta e 65 ms por palavra; a opção de resposta lenta da prévia usa 3000/2000 ms para permitir observar e interromper o streaming por ferramentas de navegador. Essa opção começa desligada.

## Interação e acessibilidade

- FAB circular fixo inferior direito; hover de ponteiro fino e foco de teclado expandem a chamada. Um toque abre.
- Diálogo nativo modal, Tab/Shift+Tab circulares, Escape, botão de fechar, clique no fundo e restauração do foco.
- Olhos e inclinação usam `useSpring`/MotionValues e um rAF para agrupar leituras de geometria, sem estado React por movimento. IntersectionObserver e visibilidade da aba interrompem o acompanhamento e pausam piscadas/raios.
- Reduced motion remove totalmente animações e transições, incluindo a onda; a abertura passa a ser instantânea.
- Streaming mantém o texto disponível no log e anuncia apenas os estados, evitando leitura token a token. Leitor de tela físico ainda requer validação.

## Fontes e manutenção

### Divergência de renderização WWV3 (MLP-1222, 2026-12-22)

A integração do agente usa agora `lumio-wave.tsx`: um contorno ondulado de 96 pontos compartilhado entre o `clip-path: polygon(...)` do conteúdo e cinco traços Canvas com a paleta MedLumen. A técnica segue o `lumio.js` fornecido. A frente parte do centro do acionador, revela o chat atrás e termina em 875 ms. A API pública, o diálogo, o adaptador, a restauração de foco e o caminho sem onda em reduced motion continuam iguais.

O WaveReveal beUI permanece disponível em `src/components/motion/wave-reveal.tsx`, com os patches anteriores e seu copyright/licença MIT preservados. O agente deixa de usar sua lente SVG, ripple SVG, backdrop blur, máscaras radiais animadas, contração inicial e brilho residual. Reinstalar o upstream não substitui a técnica local nem comprova o desempenho da integração.

O aceite de fluidez (p95 ≤33 ms e nenhum intervalo >100 ms em cinco aberturas por largura) **não foi atingido na primeira abertura em desktop**: 250 ms de pausa máxima em 1440 px, contra 858 ms com o WaveReveal. As demais aberturas, em 1440 e 390 px, passaram. Medição em build de produção, Chrome visível e RTX 3050. A causa da pausa restante não está comprovada. O relógio da onda começa no primeiro quadro, para que uma pausa antes dele não corte a animação; esse ajuste é posterior à medição.

- Arte e geometria: `Lumio.svg` e `lumio.js`, fornecidos com o protótipo aprovado. A prévia reconstitui o horizonte, ilhas, rocha, brilho, estrelas determinísticas e as nove faixas de reflexos do HTML, com controles extras de verificação.
- Eye tracker: inspiração de interação [Bencho](https://bencho.dev/blocks/eye-tracker), público/MIT; não foi copiado código Bencho.
- Wave Reveal: fonte oficial [beUI](https://beui.dev/components/motion/wave-reveal), instalada com `npx shadcn add @beui/wave-reveal --yes`, MIT, Copyright (c) 2026 Saurabh Chauhan. O aviso completo está em `src/components/lumio/BEUI-LICENSE.txt`, e o cabeçalho de `wave-reveal.tsx` traz copyright, licença e esse caminho. Motion, clsx e tailwind-merge já existiam no pacote.
- Patches locais no vendorizado `src/components/motion/wave-reveal.tsx`: `sourceRef`, quando definido, passa a ser a origem da onda em todos os tipos (`vertical`, `horizontal` e `center`), necessário para CTAs externos; o último toque continua como fallback só em `vertical` e `horizontal`; os dois tons auxiliares da onda aceitam `--wave-reveal-ahead` e `--wave-reveal-behind`, definidos com lume e maré. Reaplicar/conferir ao reinstalar pelo registro. Paleta resolvida a partir dos tokens antes do Canvas para não passar `var(...)` a `fillStyle`.
- Prévia: `/medlumen/lumio`. O painel "Testar perguntas da landing" permite experimentar os três acionadores com e sem envio automático. A contagem local de chamadas está no atributo `data-send-count` da prévia, sem persistência.

Só uma instância do agente por página. Evitar ancestrais com `transform`, `filter` ou `contain` no ponto em que o FAB é montado, pois alteram o bloco de referência de elementos fixos. A prévia não substitui a validação da futura integração na landing.
