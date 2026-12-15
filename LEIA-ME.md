# Site da Prosa Aí, versão 4

Página única em React + TypeScript + Vite + Tailwind CSS, com Framer Motion (animações), Recharts (gráficos) e Lucide (ícones). Tudo gratuito e de código aberto.

## Rodar no seu computador
1. Instale o Node.js 22 (nodejs.org, versão LTS).
2. Abra o terminal nesta pasta e rode `npm install` (uma vez só).
3. `npm run dev` abre a página em http://localhost:5173 e atualiza sozinha quando você salva um arquivo.
4. `npm test` roda os 44 testes (fórmulas, contraste das cores e a página completa: lei com fonte oficial, piloto fechado, perguntas frequentes, podcast, nenhum rastreador).
5. `npm run build` gera a pasta `dist`, que é o site pronto, já com o texto da página montado dentro do HTML (pré-renderização, feita por `scripts/prerender.mjs`).

## O que você edita no dia a dia
Só o arquivo `src/config.ts`: número do WhatsApp, vídeo de demonstração, redes (YouTube e Instagram), logo, e-mail, piloto fechado (`pilotoFechado`) e o episódio do podcast. Sem número de WhatsApp, os botões de contato abrem um e-mail para o endereço configurado. Cada botão manda no fim da mensagem de onde veio o clique, por exemplo "(site · topo)", para você saber qual botão funciona sem usar rastreador.

## Onde está cada coisa
- `src/lib/calculos.ts`: todas as fórmulas do painel de retorno e os valores iniciais das suposições.
- `src/dados/ramos.ts`: as três conversas animadas do topo (pousada, salão, clínica).
- `src/dados/simulador.ts`: perguntas e respostas do simulador da Romana.
- `src/dados/perguntas.ts`: perguntas frequentes (o mesmo texto vai para a página e para o Google).
- `src/dados/relatorio.ts`: números inventados do relatório de exemplo.
- `src/lib/financas.ts`: contas do preço do serviço e do caixa do mês.
- `public/planilhas/`: as três planilhas para baixar.
- `src/index.css`: cores, fontes e escala de tamanhos.
- `vercel.json`: cabeçalhos de segurança e cache para a Vercel.

A documentação completa (decisões de design, fórmulas e passo a passo de publicação) está no documento "Prosa Aí: site versão 2".

## Privacidade
Sem cookies, sem rastreadores, sem formulário, sem banco de dados. O CSV é gerado no navegador. O vídeo do YouTube e o episódio do Spotify só carregam depois do clique. A lista de espera do piloto é a própria mensagem que a pessoa decide enviar; o site explica para que serve o contato.

O que mudou da versão 3 para a 4 está em `MUDANCAS.md`.
