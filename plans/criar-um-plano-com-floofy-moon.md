# SELECTMOTO — Site institucional + Coleção + Painel do Lojista

## Context

O usuário quer construir, do zero, o site da **SELECTMOTO** — uma marca de curadoria de
motocicletas elétricas premium. As imagens em anexo (Guardbase, Silva Agency, hafo, Barbada,
FRZN Wear) são **apenas referência visual**; a estética deve seguir **exclusivamente o design
system fornecido** ("technical-editorial · high-contrast · dot-matrix · fragmented-imagery ·
acid-accent · structured"). O conteúdo completo está em
`src/imports/pasted_text/selectmoto-site-content.md` e é a fonte de verdade para todos os textos.

Escopo confirmado pelo usuário: **as três superfícies** —
1. Home / site institucional (10 seções)
2. Página de Coleção / Catálogo (filtros, busca, ordenação, drawer de detalhes)
3. Painel do Lojista (tabela de motos + formulário de cadastro/edição)

Stack: React + Tailwind v4. O projeto já traz um kit de componentes shadcn-style em
`src/app/components/ui/*` (button, card, drawer, sheet, table, tabs, accordion, slider, select,
badge, dialog, sonner, etc.). **Não há pacote `@make-kits` instalado** — o "design system" é o
conjunto de tokens do prompt, que será materializado em CSS + usado através dos componentes `ui/`.

Regra de negócio importante do briefing: **sem formulários de captação de lead / CRM**. Todo CTA de
contato aponta para WhatsApp (`wa.me`) com mensagem pré-preenchida. A seção final da home exibe os
dados de contato + CTA WhatsApp em vez de um formulário que salva lead.

## Design tokens (materialização)

**`src/styles/fonts.css`** — adicionar no topo os imports Google Fonts:
- `Archivo` (display, usaremos pesos 700–900 com `font-stretch`/Archivo Expanded via `Archivo`),
- `Barlow Condensed` (fallback display condensado),
- `Inter` (body),
- `IBM Plex Mono` (mono / metadados).

**`src/styles/theme.css`** — adicionar dentro de `:root` os tokens do design system (cores
primitivas ink/slate/paper/acid/signal/cobalt/success/warning, espaçamento 8pt, radius none/pill,
border hairline, famílias de fonte) e registrá-los em `@theme inline` para virarem utilitários
Tailwind v4 (`bg-ink-900`, `text-acid-400`, `font-display`, `font-mono`, `rounded-pill`, etc.).
Não remover os tokens shadcn existentes — apenas estender. Ajustar os defaults de `h1..h4`/`body`
para usar `--font-body`/`--font-display` conforme a escala tipográfica (saltos extremos: display
4–8× o body).

Regras a codificar como convenção (não como código):
- Paleta ~90% neutra; **um único evento de cor (acid) por tela**.
- `acid.400` só em display grande, blocos preenchidos ou CTA — nunca em corpo/traço fino.
- Sem shadow/blur/glow/gradiente. Contraste de superfície no lugar de elevação.
- Metadados em mono, ALL CAPS, `[BRACKETED]`, tracking generoso.
- Crops de imagem pill-shape; retratos/fotos dessaturados para a paleta slate.

## Arquitetura de rotas

Instalar/roteamento com `react-router` (já em `package.json`, v7). `src/app/App.tsx` monta o
`BrowserRouter` + rotas:
- `/` → `HomePage`
- `/colecao` → `CatalogPage`
- `/painel` → `DealerAdminPage`

Header e Footer compartilhados via um `SiteLayout` (só para rotas públicas `/` e `/colecao`). O
painel do lojista usa seu próprio chrome mínimo.

## Dados mock compartilhados

`src/app/data/motorcycles.ts` — array tipado (`Motorcycle`) com as ~9 motos do conteúdo
(marca, modelo, ano, km, cor, categoria, tipo, selo, preço/"Sob consulta", ficha técnica completa,
destaques, descrição, disponibilidade, imagem). Fotos reais via Unsplash (buscar "electric
motorcycle", "sport motorcycle" etc.) importadas e mapeadas por moto. Este array alimenta Home
(destaque + grid resumido), Catálogo e, em estado local mutável (`useState`), o Painel do Lojista.
Constantes auxiliares: categorias, marcas, faixas de autonomia/bateria, e helper
`whatsappLink(msg)`.

## Componentes a criar (`src/app/components/`)

Primitivos de marca (envolvem os `ui/` com os tokens):
- `brand/SectionMeta.tsx` — rótulo mono `[BRACKETED]` de canto de seção (ex.: `01 / SOBRE`).
- `brand/AcidButton.tsx` e uso de `ui/button` com variantes sólido/ghost outline + seta `→`,
  label mono caixa alta.
- `brand/DotMatrix.tsx` — textura dot-matrix/halftone via SVG/CSS radial-gradient (fundo de dados,
  rasterização). Densidade parametrizável.
- `brand/PillImage.tsx` — wrapper de `ImageWithFallback` com crop pill/`rounded-pill`, wash slate.
- `brand/Marquee.tsx` — faixa de marcas (carrossel simples com `motion` ou CSS).

Layout:
- `layout/Header.tsx` — fixo, logo SELECTMOTO, nav (Início·Sobre·Coleção·Destaque·Processo·
  Perguntas), ações Buscar + "Agendar visita" (WhatsApp).
- `layout/Footer.tsx` — sobre, navegação, serviços, contato, redes, rodapé legal.
- `layout/SiteLayout.tsx` — Header + `<Outlet/>` + Footer.

Seções da Home (`components/home/`): `Hero.tsx`, `About.tsx` (5% + 3 princípios + timeline),
`FeaturedMoto.tsx` (ficha + abas com `ui/tabs` + anotações), `CollectionPreview.tsx` (filtros pill
+ grid de cards + bloco "não encontrou"), `Services.tsx` (3 serviços + bloco de citação),
`Process.tsx` (stepper 4 etapas), `Testimonials.tsx` (3 depoimentos), `Faq.tsx` (`ui/accordion`),
`FinalCta.tsx` (contato + WhatsApp, **sem** salvar lead).

Catálogo (`components/catalog/`): `CatalogHeader.tsx` (breadcrumb, contador dinâmico, busca,
ordenação com `ui/select`), `FilterSidebar.tsx` (disponibilidade, faixa de valor com `ui/slider`,
marca multi-seleção `ui/checkbox`, categoria, autonomia, bateria, "Limpar"), `MotoCard.tsx`,
`MotoDetailDrawer.tsx` (`ui/sheet`/`ui/drawer`: imagem com marca-d'água tipográfica + badge, ficha,
destaques, bloco de valor, CTA WhatsApp pré-preenchido), estado vazio. Lógica de filtro/busca/ordem
com `useMemo` local.

Painel (`components/admin/`): `AdminHome.tsx` (título, "+ Nova moto", busca, `ui/table` com
Foto·Modelo·Data·Preço·Status·Selo·Ações Editar/Excluir/Pausar), `MotoForm.tsx` (`ui/dialog` ou
página: seções Identificação, Dados de uso, Classificação, Ficha técnica, Comercial, Selos, Destaques
editáveis, Documentação/Mídia como uploads stub, ações Salvar/Salvar rascunho/Cancelar). Feedback
com `toast` do `sonner`. CRUD sobre estado local (mock, sem backend).

## Imagens

- Fotos de motos: buscar no Unsplash (tool `search_photos`) e importar como binding ES, passar para
  `ImageWithFallback` — nunca string de caminho direta em `src`. `object-cover`, crops pill onde a
  linguagem pede. Retratos/fotos dessaturados (filtro grayscale/slate) para caber na paleta.
- Textura dot-matrix é gerada em código (SVG/CSS), não imagem.
- As imagens de referência em `src/imports/*.png` **não** são usadas como conteúdo — só nortearam a
  linguagem visual já capturada nos tokens.

## Supabase

Classificação: **PureFrontend**. Todo o conteúdo é mock/estado local (o próprio briefing diz "sem
CRM/lead" e o painel é demonstração). Nenhuma integração de backend neste build.

## Passos de implementação (ordem)

1. `fonts.css` + `theme.css`: imports de fonte e tokens do design system.
2. `data/motorcycles.ts` + busca de imagens Unsplash; helper `whatsappLink`.
3. Primitivos de marca (`brand/*`).
4. `layout/*` + rotas em `App.tsx` (react-router).
5. Seções da Home → montar `HomePage`.
6. `CatalogPage` (filtros/busca/ordenação/drawer).
7. `DealerAdminPage` (tabela + form + toasts).
8. Passada de polimento: ritmo de seção (96–128px), assimetria, regra de acento único por tela,
   responsividade (mobile-first, header colapsável).

## Verificação

- App já roda no dev server do Figma Make; validar na superfície de preview (não usar localhost).
- Navegar `/` → `/colecao` → `/painel` pelo header/links.
- Home: todas as 10 seções presentes com o texto exato do markdown; FAQ expande; carrossel de marcas
  roda; CTAs abrem WhatsApp com mensagem correta; nenhum formulário que "captura lead".
- Coleção: filtros por marca/categoria/preço/autonomia/bateria e busca reduzem o grid; ordenação
  reordena; contador dinâmico bate; drawer abre com ficha e CTA WhatsApp pré-preenchido; estado vazio
  aparece quando nada casa.
- Painel: criar/editar/pausar/excluir moto atualiza a tabela; toasts de sucesso/erro corretos;
  moto "pausada" some do público (refletir via status no array compartilhado).
- Checagem visual dos tokens: apenas um evento de acid por tela, sem shadows/gradientes, metadados
  mono em caixa alta, crops pill, contraste AA.
