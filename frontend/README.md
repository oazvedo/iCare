# iCare — Frontend

Farmácia delivery: catálogo de medicamentos, carrinho, receita médica e acompanhamento de pedido.

**Stack:** React 19 · TypeScript · Vite 6 · TailwindCSS 3 · shadcn/ui (Radix) · TanStack Query · Zustand · React Hook Form + Zod · Axios · PWA.

---

## Como rodar

```bash
npm install
cp .env.example .env   # opcional: o padrão já é o modo mock
npm run dev            # http://localhost:5173
```

O app roda **sem backend**: `VITE_API_MODE=mock` usa repositórios em memória.
Login demo: qualquer e-mail válido + senha com 6 caracteres ou mais.

| Script            | O que faz                          |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Servidor de desenvolvimento        |
| `npm run build`   | Typecheck + bundle de produção     |
| `npm run preview` | Serve o build (útil para testar PWA) |
| `npm run typecheck` | Só a checagem de tipos           |

---

## Arquitetura

Três ideias combinadas, cada uma resolvendo um problema diferente:

| Padrão                    | Onde aparece                        | Problema que resolve                         |
| ------------------------- | ----------------------------------- | -------------------------------------------- |
| **Feature-Sliced Design** | organização de `src/`               | onde cada arquivo mora e quem pode importar quem |
| **Clean / Hexagonal**     | `model/` vs `api/` dentro das entidades | regra de negócio independente de React e de HTTP |
| **Atomic Design**         | `shared/ui/`                        | vocabulário visual reutilizável              |

### Camadas (FSD) — a regra de ouro

```
app → pages → widgets → features → entities → shared
```

**Uma camada só importa das camadas abaixo dela.** `entities` nunca importa `features`;
`shared` não importa ninguém. Quando bater a dúvida "onde coloco isso?", a resposta é a
camada mais baixa que ainda faz sentido.

```
src/
├── app/                    # composition root: providers, rotas, estilos globais
│   ├── providers/          # QueryProvider (TanStack Query)
│   ├── router/             # paths.ts (URLs), router.tsx, protected-route.tsx
│   └── styles/             # tokens.css (paleta) + index.css (Tailwind)
│
├── pages/                  # uma pasta por rota — só compõe widgets/features
│   ├── home/ catalog/ medicine/ cart/ checkout/
│   └── orders/ order-details/ login/ profile/ not-found/
│
├── widgets/                # blocos compostos e autossuficientes
│   ├── app-shell/          # layout raiz (header + conteúdo + bottom nav)
│   ├── header/ bottom-nav/
│   ├── medicine-grid/      # entidade (card) + feature (adicionar ao carrinho)
│   └── cart-summary/       # resumo de valores, usado no carrinho e no checkout
│
├── features/               # ações do usuário — sempre um verbo
│   ├── auth/login/
│   ├── catalog/filter-medicines/
│   ├── cart/add-to-cart/
│   ├── checkout/place-order/
│   └── prescription/upload-prescription/
│
├── entities/               # o domínio do negócio
│   ├── medicine/  cart/  order/  user/
│   │   ├── model/          # DOMÍNIO: types, regras puras, ports, stores
│   │   ├── api/            # INFRAESTRUTURA: repositórios + hooks de query
│   │   └── ui/             # representação visual da entidade (card, linha)
│   └── ...
│
└── shared/                 # infra sem regra de negócio
    ├── api/                # cliente axios, query-keys
    ├── config/             # env.ts (único lugar que lê import.meta.env)
    ├── lib/                # utils, formatadores, hooks genéricos
    └── ui/                 # Atomic Design: atoms → molecules → organisms
```

### Clean Architecture na prática (padrão ports & adapters)

Dentro de cada entidade, `model/` é o núcleo e `api/` é o detalhe substituível:

```
model/types.ts        →  tipos do domínio (Medicine, Order, CartItem)
model/medicine.ts     →  regras PURAS (desconto, disponibilidade, filtro)
model/ports.ts        →  a INTERFACE que o domínio exige (MedicineRepository)
api/*.repository.ts   →  os ADAPTADORES que implementam a porta (mock | HTTP)
api/queries.ts        →  hooks TanStack Query que consomem o repositório
```

Trocar de fonte de dados é uma linha, no fim do repositório:

```ts
export const medicineRepository: MedicineRepository = env.isMock ? mockRepository : httpRepository
```

Nenhum componente sabe se o dado veio de um array em memória ou da API. Nenhuma regra de
negócio importa React, DOM ou axios — por isso `model/` é testável com `node` puro.

### Atomic Design em `shared/ui`

| Nível         | O que é                                     | Exemplos                                        |
| ------------- | ------------------------------------------- | ----------------------------------------------- |
| **atoms**     | elemento indivisível, sem lógica de negócio | `Button`, `Input`, `Badge`, `Skeleton`, `Logo`  |
| **molecules** | poucos átomos com um propósito              | `FormField`, `SearchField`, `QuantityStepper`, `Price` |
| **organisms** | estrutura reutilizável e independente       | `Dialog`, `Section`                             |

Componentes que **conhecem o domínio** não moram aqui — vão para `entities/*/ui`
(`MedicineCard`, `CartLine`, `OrderCard`) ou para `widgets/`.

### Estado: cada tipo no seu lugar

| Tipo de estado           | Ferramenta            | Onde                                   |
| ------------------------ | --------------------- | -------------------------------------- |
| Dados do servidor        | TanStack Query        | `entities/*/api/queries.ts`            |
| Estado do cliente        | Zustand (persistido)  | `cart.store.ts`, `session.store.ts`    |
| Estado de formulário     | React Hook Form + Zod | `features/*/model/schema.ts`           |
| Estado de URL            | React Router          | `useSearchParams` (ex.: `?categoria=`) |

---

## Design

Minimalismo inspirado no app da Amil: branco domina, o indigo é a marca. A regra que
mantém isso longe do "colorido decorativo": **cor só entra quando carrega significado**.

| Papel                | Cor                | Onde aparece                                  |
| -------------------- | ------------------ | --------------------------------------------- |
| Marca (chrome)       | indigo `#4F46E5`   | header, navegação, ações primárias, painel da home |
| Economia / entrega   | esmeralda          | preço com desconto, frete grátis, selo `−%`   |
| Receita médica       | âmbar              | selo no card, banner da home, upload no checkout |
| Tarja preta / erro   | vermelho           | alerta de medicamento controlado              |
| Pedido a caminho     | azul (info)        | status do pedido                              |

Além disso, **cada categoria tem cor e ícone próprios**
([`category-visuals.ts`](src/entities/medicine/ui/category-visuals.ts)) — vitaminas em âmbar,
infantil em teal, dor e febre em rosa. A mesma cor aparece no thumbnail do produto, no chip
do filtro, no tile da home e na linha do carrinho, então o usuário reconhece a seção antes
de ler o texto. Cores de categoria vêm da paleta do Tailwind de propósito: são de apoio e
não competem com o indigo da marca.

Tokens de marca e semânticos ficam em [`tokens.css`](src/app/styles/tokens.css) — trocar a
identidade é editar aquele arquivo. Tipografia: Inter. Sombras neutras (nada de brilho
colorido), escala de cantos em vez de um raio único.

Layout **mobile-first**: bottom navigation no celular, header horizontal a partir de `md`.

## Mobile

O app é uma **PWA instalável** (`vite-plugin-pwa`): abrindo no celular, "Adicionar à tela de
início" gera um ícone e roda em tela cheia, sem barra do navegador.

Para um app **nativo** no futuro (Expo/React Native), a UI precisa ser reescrita — Tailwind e
Radix dependem do DOM. Mas as camadas `entities/*/model` e `shared/lib` são TypeScript puro,
sem nenhuma dependência de navegador: elas migram para um monorepo (`packages/core`) sem
alteração, junto com os contratos de repositório.

## Conectando ao backend

1. Suba a API (`../backend`).
2. No `.env`: `VITE_API_MODE=http` e `VITE_API_URL=http://localhost:5000/api`.

Endpoints esperados pelos adaptadores HTTP:

| Método | Rota              | Usado por                     |
| ------ | ----------------- | ----------------------------- |
| `GET`  | `/medicines`      | catálogo (aceita query params) |
| `GET`  | `/medicines/:id`  | detalhe do medicamento        |
| `GET`  | `/orders`         | lista de pedidos              |
| `GET`  | `/orders/:id`     | detalhe do pedido             |
| `POST` | `/orders`         | criar pedido                  |
| `POST` | `/auth/login`     | login (retorna `{ user, token }`) |
| `POST` | `/auth/logout`    | logout                        |

Valores monetários trafegam **em centavos (inteiro)** — nunca `float`.

## Próximos passos sugeridos

- Cadastro de usuário e recuperação de senha
- Upload real da receita (multipart) + validação pelo farmacêutico
- Busca de endereço por CEP (ViaCEP) no checkout
- Testes: Vitest para `model/` (regras puras) e Testing Library para as features
- Code splitting por rota (`React.lazy`) — o bundle já passou de 500 kB
- ESLint + Prettier + hook de pre-commit
