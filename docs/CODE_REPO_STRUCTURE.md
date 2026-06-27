# Proposta de Estrutura do Repositório de Código

Este repositório (`code4future`) é a **fundação institucional** da comunidade:
manifesto, governança, regras e o site. O **código do ecossistema** vive em um
repositório separado para manter responsabilidades limpas.

## 1. Nome proposto

**`code4future-libs`** (alternativas: `c4f-stack`, `openaccel`). A decisão final
do nome cabe ao TSC. Ao longo deste documento usamos `code4future-libs`.

> Recomendação: usar uma **GitHub Organization** (`code4future`) contendo:
> - `code4future` (este — fundação + site)
> - `code4future-libs` (código)
> - `code4future-infra` (CI, runners multi-fornecedor, IaC) — opcional
> Isso permite times, permissões e governança por papel de forma nativa.

## 2. Estratégia: monorepo modular

Para começar, recomendamos um **monorepo** com pacotes independentes. É mais
fácil coordenar padrões, CI e atribuição em um só lugar; podemos extrair um
módulo para repo próprio quando ele amadurecer.

## 3. Árvore proposta

```
code4future-libs/
├── README.md
├── LICENSE                       # Apache-2.0 (igual à fundação)
├── CONTRIBUTING.md               # aponta para as regras da fundação
├── CODEOWNERS                    # mapeia módulos → mantenedores/papéis
├── .git-blame-ignore-revs        # commits mecânicos a ignorar no blame
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── pull_request_template.md  # checklist de gates (cross-check, sec, etc.)
│   └── workflows/
│       ├── ci.yml                # build + testes em matriz de backends
│       ├── portability.yml       # roda em CPU, ROCm, oneAPI/SYCL, etc.
│       ├── security.yml          # SAST, scan de dependências, segredos
│       ├── dco.yml               # exige Signed-off-by
│       └── attribution.yml       # gera relatório de autoria
│
├── docs/                         # documentação técnica do código
│
├── libs/                         # o coração: bibliotecas portadas/criadas
│   └── <nome-da-lib>/
│       ├── ORIGIN.md             # origem upstream + licença, se port
│       ├── PORTABILITY.md        # backends suportados + status
│       ├── include/              # API pública agnóstica
│       ├── src/
│       │   ├── common/           # código independente de backend
│       │   └── backends/
│       │       ├── cpu/
│       │       ├── rocm/         # AMD (HIP)
│       │       ├── sycl/         # Intel oneAPI / portável
│       │       ├── vulkan/
│       │       └── metal/        # Apple
│       ├── tests/
│       │   ├── correctness/      # mesmos resultados em todo backend
│       │   └── benchmarks/       # desempenho por backend
│       └── examples/
│
├── core/                         # camada de abstração comum a todas as libs
│   ├── abstraction/              # API de dispositivos/memória/kernels
│   └── runtime/                  # seleção de backend em tempo de execução
│
├── tools/
│   ├── attribution/              # scripts de mapeamento de autoria
│   └── portability-check/        # valida a "definição de port bem-sucedido"
│
├── benchmarks/                   # suíte comparativa entre backends
└── examples/                     # demos de ponta a ponta
```

## 4. Convenções por módulo

Cada biblioteca em `libs/<nome>/` deve conter:

- **`ORIGIN.md`** — se é port, de onde veio, qual a licença upstream, o que
  mudou.
- **`PORTABILITY.md`** — tabela de backends suportados e status:

  | Backend | Status | Cobertura de testes | Regressão de perf. vs CUDA |
  |---------|--------|---------------------|----------------------------|
  | CPU     | ✅     | 100%                | n/a                        |
  | ROCm    | ✅     | 100%                | +12%                       |
  | SYCL    | 🟡     | 80%                 | +35%                       |
  | Vulkan  | 🔴     | —                   | —                          |

- **Testes que comprovam o mesmo resultado em ≥ 2 backends** (condição de
  aceitação — ver [definição de port bem-sucedido](../CONTRIBUTING.md)).

## 5. CODEOWNERS e papéis

O arquivo `CODEOWNERS` liga cada caminho aos times responsáveis, fazendo o
GitHub exigir automaticamente a revisão das pessoas certas:

```
/libs/linalg/        @code4future/maintainers-linalg
/src/backends/rocm/  @code4future/backend-rocm
*                    @code4future/security  # security revisa tudo sensível
```

Times do GitHub espelham os [papéis](ROLES.md): `reviewers`, `cross-checkers`,
`security`, `approvers`, `auditors`.

## 6. Camada de abstração: decisão técnica em aberto

A escolha da(s) tecnologia(s)-base (SYCL, Kokkos, OpenMP target, Triton, MLIR/
IREE, HIP direto) é a **primeira grande decisão de arquitetura do TSC**.
Recomendação inicial para discussão: **SYCL como camada portável de propósito
geral** + **MLIR/Triton para kernels de alto desempenho**, com uma API própria
fina por cima para isolar a comunidade de mudanças nessas bases. Esta decisão
deve virar um documento de arquitetura (ADR) no `docs/` do repo de código.

## 7. Primeiro passo concreto

Antes de recrutar em massa: **portar uma única biblioteca de verdade**, pequena
e útil, seguindo toda esta estrutura e todos os gates — para provar o processo e
ter um caso real que recrute por exemplo, não por manifesto.
