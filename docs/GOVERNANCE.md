# Governança

A Code4Future é uma meritocracia transparente. Decisões são tomadas em aberto,
o poder vem do histórico de contribuição verificável, e nenhuma pessoa ou
empresa controla o projeto sozinha.

## 1. Estrutura de decisão

| Nível | Quem | Decide sobre |
|-------|------|--------------|
| **Contribuidores** | Qualquer pessoa com ao menos 1 contribuição aceita | Conteúdo dos próprios PRs; participação em discussões |
| **Mantenedores** | Contribuidores promovidos por mérito | Merge dentro de seus módulos; concessão de papéis de revisão |
| **Conselho Técnico (TSC)** | 5–9 mantenedores eleitos | Arquitetura geral, padrões, escolha de tecnologias-base, resolução de impasses |
| **Coordenação de Comunidade** | Voluntários designados pelo TSC | Código de Conduta, moderação, eventos |

Nenhum nível é vitalício. Todos os papéis podem ser revistos.

## 2. Como se sobe de nível (concessão de papéis)

Papéis de confiança (`reviewer`, `cross-checker`, `approver`,
`security-analyst`, `auditor`, `maintainer`) são concedidos por **mérito
demonstrado**, não por antiguidade ou indicação política.

Critérios mínimos sugeridos:
- **reviewer / cross-checker:** ≥ 5 contribuições aceitas + indicação de 2
  mantenedores.
- **maintainer / approver:** ≥ 20 contribuições aceitas, histórico de revisões
  de qualidade, voto favorável da maioria dos mantenedores do módulo.
- **security-analyst:** comprovação de competência (histórico, certificações
  ou avaliação prática) + aprovação do TSC.
- **auditor:** indicado pelo TSC, sem conflito com áreas que audita.

Toda concessão é **registrada publicamente** (em `CONTRIBUTORS.yml` e nos times
do repositório de código) com data e quem indicou.

## 3. Como decisões são tomadas

1. **Lazy consensus (padrão).** Uma proposta aberta por ≥ 72h sem objeções
   fundamentadas é considerada aceita.
2. **Objeção fundamentada.** Qualquer contribuidor pode objetar com
   justificativa técnica. A objeção precisa ser respondida, não ignorada.
3. **Votação (quando há impasse).** O TSC vota; maioria simples decide; empates
   são quebrados pelo coordenador do TSC. Votos são públicos.
4. **Mudanças de princípio** (Manifesto, Licenciamento, regra de royalties)
   exigem **supermaioria de 2/3 do TSC** e período de comentários de 14 dias.
   **A cláusula de "uso livre e sem royalties" é imutável** — ver
   [LICENSING](LICENSING.md).

## 4. Eleição do Conselho Técnico (TSC)

- Mandato de 12 meses, renovável.
- Elegíveis: mantenedores ativos.
- Eleitores: todos os contribuidores com ≥ 1 contribuição nos últimos 12 meses.
- Voto público, registrado no repositório.
- Limite: no máximo **2 membros do TSC** podem ter vínculo empregatício com a
  mesma empresa (anti-captura corporativa).

## 5. Resolução de conflitos

1. Discussão aberta entre as partes.
2. Mediação por um Coordenador de Comunidade.
3. Escalada ao TSC, cuja decisão é final no plano técnico.
4. Violações do Código de Conduta seguem processo próprio (ver
   [CODE_OF_CONDUCT](../CODE_OF_CONDUCT.md)).

## 6. Anti-captura

Para evitar que o projeto seja capturado por um interesse comercial:
- Nenhuma empresa tem assento garantido em nada.
- Limite de concentração no TSC (cláusula 4).
- Licença permissiva + cláusula de royalty-zero imutável tornam um "sequestro"
  economicamente inútil: qualquer fork pode continuar livre.
- Toda decisão e financiamento são transparentes e públicos.

## 7. Financiamento (quando houver)

Doações, grants e patrocínios são bem-vindos para custear infraestrutura
(CI com hardware multi-fornecedor, hospedagem, eventos). Regras:
- Contas públicas e auditáveis.
- Nenhum patrocinador compra decisão técnica ou prioridade de roadmap.
- Recursos nunca se convertem em royalties ou licenças pagas do código.

## 8. Mudanças nesta governança

Alterações neste documento seguem a cláusula 3.4 (supermaioria de 2/3 do TSC +
14 dias de comentários), exceto princípios imutáveis, que não podem ser
alterados.
