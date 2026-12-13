# Site da Prosa Aí, versão 2

Página única em React + TypeScript + Vite + Tailwind CSS, com Framer Motion (animações), Recharts (gráficos) e Lucide (ícones). Tudo gratuito e de código aberto.

## Rodar no seu computador
1. Instale o Node.js 22 (nodejs.org, versão LTS).
2. Abra o terminal nesta pasta e rode `npm install` (uma vez só).
3. `npm run dev` abre a página em http://localhost:5173 e atualiza sozinha quando você salva um arquivo.
4. `npm test` roda os 36 testes (fórmulas do painel e das ferramentas financeiras, relatório de exemplo, CSV, WhatsApp, contraste das cores, página completa).
5. `npm run build` gera a pasta `dist`, que é o site pronto.

## O que você edita no dia a dia
Só o arquivo `src/config.ts`: número do WhatsApp, vídeo de demonstração, redes (YouTube e Instagram), logo e e-mail. Sem número de WhatsApp, os botões de contato abrem um e-mail para o endereço configurado.

## Onde está cada coisa
- `src/lib/calculos.ts`: todas as fórmulas do painel de retorno e os valores iniciais das suposições.
- `src/dados/ramos.ts`: as três conversas animadas do topo (pousada, salão, clínica).
- `src/dados/simulador.ts`: perguntas e respostas do simulador da Romana.
- `src/dados/relatorio.ts`: números inventados do relatório de exemplo.
- `src/lib/financas.ts`: contas do preço do serviço e do caixa do mês.
- `public/planilhas/`: as três planilhas para baixar.
- `src/index.css`: cores, fontes e escala de tamanhos.
- `vercel.json`: cabeçalhos de segurança e cache para a Vercel.

A documentação completa (decisões de design, fórmulas e passo a passo de publicação) está no documento "Prosa Aí: site versão 2".

## Privacidade
Sem cookies, sem rastreadores, sem formulário, sem banco de dados. O CSV é gerado no navegador. O vídeo do YouTube só carrega depois do clique.
