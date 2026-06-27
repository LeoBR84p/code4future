# Licenciamento e Cláusula de Uso Livre

> **Princípio imutável:** Todo código produzido pela Code4Future é livre,
> gratuito e perpétuo, sem qualquer royalty, taxa de licença ou restrição
> comercial. Esta regra não pode ser revogada por nenhuma decisão de governança.

## 1. Licença escolhida: Apache License 2.0

Todo o código do ecossistema é licenciado sob a **Apache License 2.0**.

Por que Apache-2.0 e não outra:
- **Royalty-zero explícito e perpétuo.** Concede uso, modificação e distribuição
  sem qualquer pagamento.
- **Concessão expressa de patente.** Cada contribuidor concede, irrevogavelmente,
  uma licença de patente royalty-free sobre suas contribuições. Isso protege a
  comunidade de "armadilhas de patente" — crucial em computação de baixo nível.
- **Cláusula de retaliação de patente.** Quem processar a comunidade por patente
  perde a licença — um escudo coletivo.
- **Compatível com uso comercial e com a maioria dos projetos open source.**
- **Exige preservação de avisos de copyright e atribuição** — alinhado ao nosso
  princípio de autoria rastreável.

> Documentação, site e textos (não-código) são licenciados sob
> **Creative Commons Attribution 4.0 (CC BY 4.0)**.

Ver o arquivo [`LICENSE`](../LICENSE) para o texto integral.

## 2. O que todo contribuidor aceita (resumo)

Ao contribuir, você declara e concorda que:

1. **Você tem o direito de contribuir** com aquele código (é seu, ou você tem
   permissão para licenciá-lo sob Apache-2.0).
2. **Você licencia sua contribuição sob Apache-2.0**, de forma perpétua,
   mundial, não exclusiva, **sem royalties** e irrevogável.
3. **Você renuncia a qualquer cobrança futura** de royalty, licença ou taxa
   sobre o uso do código que contribuiu.
4. **Você concede a licença de patente** descrita na Apache-2.0 sobre qualquer
   patente que cubra sua contribuição.
5. **Sua autoria é preservada** (ver [ATTRIBUTION](ATTRIBUTION.md)) — renunciar
   a royalties **não** significa renunciar ao crédito.

## 3. Como você declara isso: DCO (Developer Certificate of Origin)

Usamos o **DCO** em vez de um CLA burocrático. Na prática:

- Todo commit deve ser assinado com `Signed-off-by: Seu Nome <email>`.
- Isso é feito automaticamente com `git commit -s`.
- A assinatura significa que você certifica o
  [Developer Certificate of Origin 1.1](https://developercertificate.org/) e os
  termos da seção 2 acima.

PRs com commits sem `Signed-off-by` são bloqueados automaticamente até correção.

## 4. Dependências de terceiros

- Só aceitamos dependências com licenças **permissivas e royalty-free**
  (Apache-2.0, MIT, BSD, MPL-2.0, ISC e similares).
- **Proibido** incorporar código sob licenças que imponham royalties, cláusulas
  "non-commercial", ou termos incompatíveis com a Apache-2.0.
- Ao portar uma biblioteca existente, respeitamos a licença upstream e
  documentamos a origem em um arquivo `ORIGIN.md` do módulo.
- Em caso de dúvida, abra uma issue com a tag `licensing`.

## 5. Por que royalty-zero é imutável

A democratização tecnológica só é real se for **irreversível**. Se a regra de
gratuidade pudesse ser revogada amanhã, todo o trabalho doado viraria, no fim,
ativo privado de alguém. Por isso a cláusula de uso livre e sem royalties está
acima da governança e não pode ser alterada — nem por unanimidade. Quem não
concorda com isso é livre para não contribuir; quem contribui, contribui para
sempre, para todos.

## 6. Marca e nome

O nome e a identidade "Code4Future" podem ser protegidos como marca **apenas
para impedir uso enganoso** (alguém fingindo ser o projeto oficial). A marca
nunca será usada para restringir o uso livre do código.
