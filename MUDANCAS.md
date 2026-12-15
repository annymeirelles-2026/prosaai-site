# Versão 4: o que mudou e onde

Feita a partir do ramo main do repositório prosaai-site (o que está no ar), em 15/12/2026.

| Melhoria | Arquivos |
| --- | --- |
| Caixa da escala com o texto da Emenda Constitucional 141 (fonte: Planalto) | src/componentes/Dor.tsx |
| Botão "Vídeo em produção" removido (o botão volta sozinho quando houver vídeo em config.ts) | src/componentes/hero/Hero.tsx, src/componentes/hero/VideoLeve.tsx |
| Botão de contato no cabeçalho fixo; menu do computador só a partir de 1280 px | src/componentes/comum/Cabecalho.tsx, src/componentes/comum/BotaoContato.tsx (novo) |
| Botão flutuante no canto (tablet e computador); no celular o cabeçalho fixo faz esse papel | src/componentes/comum/BotaoFlutuante.tsx |
| Topo: título mantido, novo subtítulo, botão principal para conversa, secundário para a calculadora, aviso de piloto fechado; sem animação de entrada no texto | src/componentes/hero/Hero.tsx |
| Piloto fechado e lista de espera, com aviso de finalidade do contato (LGPD); e-mail com assunto "Diagnóstico e lista de espera do piloto · Prosa Aí" e corpo pronto | src/config.ts, src/lib/whatsapp.ts, src/lib/contato.ts, src/componentes/ChamadaFinal.tsx, src/componentes/Perguntas.tsx, src/componentes/Seguranca.tsx |
| Seção "Ouça a equipe" com o episódio do Spotify (carrega só depois do toque) e aviso de vozes de IA | src/componentes/Podcast.tsx (novo), src/config.ts, vercel.json (permite o tocador do Spotify) |
| Ícone do Spotify no rodapé, ao lado de YouTube e Instagram; frase de posicionamento | src/componentes/comum/Rodape.tsx |
| Perguntas frequentes (9), com as respostas seguras pedidas em 15/12 às 15h35, e dados estruturados para o Google | src/dados/perguntas.ts (novo), src/componentes/Perguntas.tsx (novo), src/entry-server.tsx (novo) |
| "Quatro peças" virou "Cinco peças" | src/componentes/arquitetura/MapaArquitetura.tsx |
| Chamada curta no fim das seções principais | src/componentes/comum/Secao.tsx + Dor, RelatorioMes, SimuladorRomana, Financas, MapaArquitetura, Seguranca, Pacote |
| Garantias do piloto no pacote | src/componentes/Pacote.tsx |
| Comparativo da calculadora em cartões empilhados no celular | src/componentes/painel/TabelaComparativa.tsx |
| Calculadora não estoura mais a largura do celular (antes, a página rolava para o lado) | src/componentes/painel/PainelRetorno.tsx |
| Gráfico só monta no navegador (sem erro na pré-renderização) | src/componentes/painel/PainelRetorno.tsx |
| Título e descrição para o Google, endereço canônico, robots.txt, mapa do site | index.html, public/robots.txt, public/sitemap.xml |
| Página montada no build (texto no HTML antes do JavaScript), fonte principal baixada mais cedo | scripts/prerender.mjs (novo), src/entry-server.tsx, src/main.tsx, package.json |
| Testes atualizados (44), inclusive os que falham se aparecer telefone, link de WhatsApp, prazo de implantação, "sem fidelidade" ou "multa" | src/App.test.tsx, src/lib/apoio.test.ts |
| Bastidor da demonstração: "planilha de disponibilidade" no lugar de "calendário de reservas" | src/dados/ramos.ts, src/dados/simulador.ts |
