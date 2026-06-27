# Como Contribuir

Bem-vindo(a) à Code4Future. Toda contribuição — uma linha de código, um teste,
uma tradução, uma revisão — nos aproxima de um ecossistema de computação livre.
Leia o [Manifesto](MANIFESTO.md) para entender o porquê e o
[Código de Conduta](CODE_OF_CONDUCT.md) para entender como nos tratamos.

## 1. Antes de tudo: a regra de ouro

**Toda contribuição é doada de forma totalmente livre e gratuita, sob a
[Apache License 2.0](LICENSE), sem qualquer royalty.** Ao abrir um PR, você
concorda com os termos de [LICENSING](docs/LICENSING.md). Sem exceções.

## 2. Primeiros passos

1. Leia o Manifesto, [ROLES](docs/ROLES.md) e [GOVERNANCE](docs/GOVERNANCE.md).
2. **Cadastre-se** como contribuidor pelo site ou abrindo uma issue
   "Contributor Application" (adiciona você ao `CONTRIBUTORS.yml`).
3. Procure issues marcadas como `good first issue` ou `good first port`.
4. Comente na issue dizendo que vai trabalhar nela, para evitar duplicação.

## 3. Configurando sua identidade (obrigatório)

Para que sua autoria seja corretamente atribuída (ver
[ATTRIBUTION](docs/ATTRIBUTION.md)) e o DCO seja respeitado:

```bash
git config user.name "Seu Nome"
git config user.email "seu-email@exemplo.com"   # o mesmo do CONTRIBUTORS.yml
git config commit.gpgsign true                  # recomendado
```

Sempre faça commits assinados pelo DCO:

```bash
git commit -s -m "feat(linalg): porta gemm para backend ROCm"
```

O `-s` adiciona `Signed-off-by:` — sem isso, o PR é bloqueado.

## 4. Definição de "Port / Contribuição bem-sucedida"

Uma contribuição de código só é aceita se satisfizer **todos** os critérios:

- [ ] **Roda em ≥ 2 backends** independentes de fornecedor (ex.: CPU + ROCm).
- [ ] **Mesmos resultados** em todos os backends (testes de correção passam).
- [ ] **Regressão de desempenho documentada** (e dentro do limite acordado para
      o módulo, quando houver).
- [ ] **Testes automatizados** cobrindo o comportamento.
- [ ] **Sem dependências com licença incompatível** (ver LICENSING §4).
- [ ] **Commits assinados (DCO)**.
- [ ] **Documentação/`PORTABILITY.md` atualizados**.

"Funciona só em NVIDIA" ou "funciona só na minha máquina" **não** é um port.

## 5. O fluxo de uma contribuição (gates)

Cada PR passa por uma cadeia de confiança com **pessoas diferentes** em cada
etapa (ver [ROLES](docs/ROLES.md) e a Regra de Segregação de Funções):

1. **Você** abre o PR (pequeno e focado) com a checklist preenchida.
2. **CI** roda build, testes multi-backend, DCO e scans de segurança.
3. **Cross-checker** reproduz seus resultados em outro ambiente.
4. **Revisor(es)** avaliam qualidade e arquitetura.
5. **Analista de segurança** dá parecer (quando aplicável).
6. **Aprovador** confere os gates e faz o merge.
7. **Auditor** verifica o processo depois, por amostragem.

## 6. Boas práticas de PR

- Um PR = uma ideia. PRs pequenos são revisados mais rápido e melhor.
- Escreva mensagens de commit no padrão
  [Conventional Commits](https://www.conventionalcommits.org/):
  `tipo(escopo): descrição` (ex.: `fix(rocm): corrige race em reduce`).
- Inclua testes. Código sem teste raramente é aceito.
- Documente decisões não óbvias.
- Seja receptivo a revisões — elas são sobre o código, não sobre você.

## 7. Reportando bugs e propondo bibliotecas

- **Bug:** abra uma issue com passos de reprodução e ambiente.
- **Nova biblioteca para portar:** use o template "Library Port Proposal".
- **Vulnerabilidade de segurança:** **não** abra issue pública — siga
  [SECURITY](docs/SECURITY.md).

## 8. Discussões e comunidade

Decisões e ideias acontecem em aberto, nas
[GitHub Discussions](../../discussions) e nos canais da comunidade divulgados no
site. Dúvidas são sempre bem-vindas.

---

Obrigado por doar seu tempo. Uma biblioteca de cada vez.
