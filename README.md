# Mobius Watch Co.

Site da Mobius Watch Co.: página inicial cinematográfica, catálogo com filtros, 17 páginas de produto, história da marca e página de encomenda. O atendimento é feito pelos canais oficiais (WhatsApp, Instagram e e-mail). Não há carrinho nem pagamento online.

## Instalação e execução

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Versão de produção |
| `npm run start` | Serve a versão de produção (rode `build` antes) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos |

### Antes de publicar

Copie `.env.example` para `.env.local` e defina o domínio antes do `build`. Ele alimenta os endereços canônicos, o Open Graph e o sitemap. Sem ele, a Vercel usa o domínio de produção do projeto; em outra hospedagem, esses endereços apontam para `localhost`.

## Tecnologia

Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP com ScrollTrigger e Lenis. GSAP e Lenis são carregados sob demanda. O Lenis só atua com mouse ou trackpad; no toque, a rolagem é a do aparelho. As transições de página usam a View Transition do navegador. Com "reduzir movimento" ativo no sistema, as cenas presas à rolagem viram seções normais e os vídeos não iniciam sozinhos.

## Estrutura

```
materiais/            originais, sem alteração
  instagram/          fotos, vídeos e legendas de publicações da marca
  catalogo/           catálogo oficial em PDF (novembro de 2026)
  referencia/         imagem de referência visual do projeto
public/
  img/                fotos editoriais otimizadas (WebP)
  relogios/           relógios recortados
  video/              filmes curtos sem som e seus pôsteres
  sequencia/          88 quadros da cena de aproximação do Ranger Blackout
  marca/              imagem de compartilhamento
src/
  app/                rotas, metadados, sitemap, robots e estilos globais
  components/
    base/             peças reutilizadas (botão, título, foto, filme)
    inicio/           seções da página inicial
    produto/          cartão, catálogo, galeria, ficha e mostrador GMT
  animacoes/          GSAP, ScrollTrigger, Lenis e revelações na rolagem
  data/               todo o conteúdo editável
```

As capturas `Captura de Tela (1606)` a `(1611)` na raiz são os arquivos que já estavam na pasta.

## Editar o conteúdo

| Para mudar | Arquivo |
| --- | --- |
| Relógios, preços, fichas e coleções | `src/data/relogios.ts` |
| WhatsApp, e-mail, Instagram, prazo e pagamentos | `src/data/marca.ts` |
| Publicações do mosaico do Instagram | `src/data/instagram.ts` |
| Lista de imagens, dimensões e textos alternativos | `src/data/imagens.ts` |

Um relógio novo em `relogios.ts` entra sozinho no catálogo, no carrossel, no sitemap e ganha a própria página.

O mosaico do Instagram é uma seleção fixa, com link para cada publicação original. Ele não se atualiza sozinho.

## Origem das informações

- **Modelos, preços e fichas:** catálogo oficial de novembro de 2026, em PDF público ligado ao Linktree da marca.
- **Ranger Blackout e Meridian GMT Blackout:** preço e condição de pré-venda vêm das publicações da marca no Instagram.
- **WhatsApp, e-mail, prazo de encomenda e formas de pagamento:** Linktree e catálogo da marca.
- **História da marca e citações:** catálogo e legendas do Instagram oficial.

Preços e disponibilidade mudam. O site mostra a data do catálogo e pede confirmação no atendimento.

As frases de apresentação das seções são texto editorial do site. As cinco coleções são as da marca; os filtros por mostrador e movimento são uma organização do site.

## Materiais

### Já estavam na pasta

Seis capturas de tela. A imagem de referência (ORA SWISS) veio com o briefing, foi usada só como direção visual e não aparece no site.

### Obtidos de fontes públicas da marca

- Fotos de publicações do Instagram [@mobiuswatchco](https://www.instagram.com/mobiuswatchco/), em até 1440 px.
- Quatro vídeos do Instagram: Ranger Blackout, Meridian GMT Blackout, montagem de um Flagship e Aquamaster no pulso.
- Catálogo em PDF, de onde saíram os recortes dos relógios.

### Produzidos a partir desses materiais

- Recortes de fundo transparente. Como as imagens de origem são pequenas, foram ampliadas.
- Cortes curtos, sem som e comprimidos, dos quatro vídeos.
- Símbolo da marca redesenhado em vetor a partir do logotipo oficial.

Nenhum relógio foi criado ou redesenhado e nenhuma imagem foi gerada por IA para este projeto.

### Limitações

- **Vídeos não obtidos:** quatro reels (`DUEiOJoktMy`, `DUQ2Q1UkWPR`, `DgyBGI3yp96` e `DQwrMMPEREw`) só estavam disponíveis pela imagem de capa.
- **Publicações antigas:** o Instagram pede login depois de cerca de 36 publicações. As anteriores não foram consultadas.
- **Resolução:** os recortes do catálogo são pequenos, sobretudo os do Flagship. O zoom do produto mostra esse limite. Fotos originais da marca resolveriam.
- **Logotipo:** não foi encontrado arquivo vetorial oficial.
- **Filmes dos modelos Blackout:** parecem produção digital da marca ou de parceiro. As imagens do Ranger Blackout têm crédito a [@tempoaptus](https://www.instagram.com/tempoaptus/) no site.
- **Conteúdo de terceiros:** publicações de outros perfis que marcam a Mobius não foram usadas.

### Direitos de uso

Fotos, vídeos, logotipo e textos pertencem à Mobius Watch Co. e aos respectivos autores. Estar público no Instagram não autoriza a republicação. **Obtenha a autorização da marca, e do autor das imagens do Ranger Blackout, antes de publicar o site.** Confirme também o uso da imagem das pessoas que aparecem nos filmes.
