# Manifesto Code4Future

> Um ecossistema de computação livre e independente de fornecedor — ou morrer tentando.

## 1. Por que existimos

A computação de alto desempenho e a inteligência artificial modernas são hoje
profundamente dependentes de **um único fornecedor de hardware e de sua camada
de software proprietária (CUDA)**. Essa dependência concentra poder, eleva
custos, cria barreiras de entrada e torna nações, universidades, startups e
pesquisadores reféns das decisões comerciais de uma só empresa.

Acreditamos que **a infraestrutura computacional sobre a qual o futuro será
construído não pode pertencer a um único dono**. Energia, água, estradas e a
internet básica são tratadas como bens de interesse coletivo. A capacidade de
computar — de treinar modelos, simular a natureza, processar ciência — caminha
para se tornar igualmente essencial. Ela merece um caminho aberto.

## 2. O que estamos construindo

A **Code4Future** é uma comunidade aberta de pessoas que doam parte de seu tempo
e conhecimento técnico para construir, peça por peça, **um ecossistema
computacional alternativo ao CUDA**: bibliotecas, ferramentas e padrões que
sejam **agnósticos de fornecedor** (vendor-agnostic) e que rodem sobre múltiplos
backends — AMD (ROCm/HIP), Intel (oneAPI/SYCL), Apple (Metal), Vulkan, CPUs e o
que vier a existir.

Não prometemos substituir tudo da noite para o dia. Prometemos **começar e não
parar** — portar, adaptar e criar, biblioteca por biblioteca, teste por teste,
até que exista uma alternativa real e utilizável. Se falharmos, falharemos
tentando construir algo que precisava ser tentado.

## 3. Nossos princípios inegociáveis

1. **Liberdade total de uso.** Todo código produzido pela comunidade é, e sempre
   será, livre e gratuito, sem qualquer royalty, taxa de licenciamento ou
   restrição comercial. Ninguém pagará para usar o que construímos juntos.
   (Ver [LICENSING](docs/LICENSING.md).)

2. **Independência de fornecedor.** Nenhum código nosso pode exigir hardware ou
   software de um único fabricante para funcionar. Portabilidade verificável é
   condição de aceitação, não um detalhe.

3. **Mérito verificável, não promessas.** Toda contribuição é testada,
   revisada e auditada. "Funciona na minha máquina" não é uma métrica.
   Definimos objetivamente o que é um *port bem-sucedido*.

4. **Autoria reconhecida e rastreável.** Cada linha de código tem um autor
   identificável. O crédito é permanente, transparente e de quem o produziu.
   (Ver [ATTRIBUTION](docs/ATTRIBUTION.md).)

5. **Transparência radical.** Decisões, discussões e processos acontecem em
   aberto. Quem chega hoje consegue entender por que as coisas são como são.

6. **Segurança como cidadã de primeira classe.** Código que vai rodar em
   infraestrutura crítica é revisado por segurança antes de ser aceito.

7. **Respeito ao trabalho alheio.** Honramos licenças, atribuições e o esforço
   de projetos upstream. Construímos com a comunidade, não contra ela.

## 4. O que esperamos de quem chega

- Doar tempo de forma honesta, no ritmo que puder — uma hora ou cem.
- Aceitar que qualidade e segurança vêm antes de velocidade.
- Abrir mão de qualquer pretensão de royalty sobre o que contribuir.
- Tratar outros contribuidores com respeito, independente de origem ou nível.

## 5. Definição de sucesso

Teremos vencido quando uma pessoa, em qualquer lugar do mundo, puder pegar uma
carga de trabalho hoje presa ao CUDA, rodá-la sobre hardware de múltiplos
fabricantes usando ferramentas da Code4Future, **com desempenho aceitável,
testes passando e custo zero de licença** — e puder escolher seu fornecedor
pelo mérito, não pela prisão.

Até lá, continuamos. Uma biblioteca de cada vez.

---

*Este manifesto é um documento vivo. Mudanças seguem o processo descrito em
[GOVERNANCE](docs/GOVERNANCE.md).*
