# Atribuição e Mapeamento de Autoria

Renunciar a royalties **não** significa renunciar ao crédito. Um dos princípios
da Code4Future é que **cada linha de código tem um autor identificável e
permanente**. Este documento descreve como medimos e preservamos isso.

## 1. A fonte da verdade: histórico Git

O Git já é, por natureza, um sistema de autoria por linha. Nós o usamos de forma
rigorosa para que a atribuição seja confiável e automática.

### Regras que tornam a autoria confiável

1. **Identidade real e consistente.** Cada contribuidor configura
   `user.name` e `user.email` de forma estável. O mesmo email aparece em
   `CONTRIBUTORS.yml`.
2. **Commits assinados (DCO).** `git commit -s` registra `Signed-off-by`,
   ligando a contribuição a uma pessoa que certifica a origem.
3. **Assinatura criptográfica recomendada.** Commits assinados com GPG/SSH
   (`git commit -S`) provam autoria de forma forte. Encorajado para papéis de
   confiança.
4. **Sem squash que apaga autoria.** Merges preservam a autoria original dos
   commits. Não usamos squash que atribua o trabalho de muitos a uma só pessoa.
5. **Co-autoria explícita.** Trabalho em par usa trailers
   `Co-authored-by: Nome <email>` para creditar todos.

## 2. Autoria por linha: `git blame`

A pergunta "quem escreveu esta linha?" é respondida por:

```bash
git blame caminho/do/arquivo.c
```

Como a autoria pode se perder em refatorações, padronizamos o uso de
`.git-blame-ignore-revs` para ignorar commits puramente mecânicos (formatação,
renomeação em massa), de modo que o `blame` aponte o **autor lógico** da linha,
não quem rodou o formatador.

## 3. Métricas de contribuição

Mantemos um relatório de contribuição **gerado automaticamente**, não editado à
mão, para evitar disputa de crédito. O script de referência está em
[`scripts/attribution.sh`](../scripts/attribution.sh) e produz:

- **Linhas vivas por autor** (via `git blame` agregado): quantas linhas
  atualmente no código foram escritas por cada pessoa.
- **Commits por autor** e **linhas adicionadas/removidas** (via `git log`).
- **Distribuição por módulo/biblioteca.**

> Importante: número de linhas **não** é medida de valor. Uma correção de uma
> linha pode valer mais que mil linhas geradas. As métricas servem para
> **reconhecimento e transparência**, nunca como ranking de mérito que defina
> poder. Promoções seguem [GOVERNANCE](GOVERNANCE.md), que pesa qualidade.

## 4. Reconhecimento público

- **`CONTRIBUTORS.yml`** — registro oficial de quem é quem, com papéis.
- **Relatório de atribuição** — gerado pelo CI periodicamente e publicado.
- **Página de contribuidores no site** — vitrine pública.
- **Crédito preservado para sempre** pela licença Apache-2.0, que exige a
  manutenção dos avisos de autoria.

## 5. Disputas de autoria

Se alguém acreditar que seu crédito foi indevidamente atribuído ou removido:
1. Abra uma issue com a tag `attribution`.
2. Um auditor examina o histórico Git (fonte da verdade).
3. A correção, se cabível, é feita por commit rastreável — nunca reescrevendo
   silenciosamente o histórico.

## 6. Por que isso importa

Pessoas doam tempo. O mínimo que devemos a elas é **a verdade sobre quem
construiu o quê** — de forma permanente, pública e à prova de apropriação.
A gratuidade do código e o reconhecimento de quem o fez são as duas faces da
mesma moeda.
