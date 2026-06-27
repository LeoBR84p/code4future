# Papéis dos Contribuidores

A Code4Future funciona como uma cadeia de confiança: nenhuma contribuição entra
no ecossistema sem passar por pessoas com papéis claros e responsabilidades
definidas. Os papéis **não são cargos hierárquicos de poder** — são funções que
alguém assume para garantir qualidade, segurança e rastreabilidade.

Uma mesma pessoa pode acumular vários papéis ao longo do tempo, **mas nunca
exercer dois papéis conflitantes na mesma contribuição** (ver
[Regra de Segregação](#regra-de-segregação-de-funções)).

---

## Visão geral do fluxo

```
Proposta → Desenvolvimento → Cross-check → Revisão → Segurança → Aprovação → Merge → Auditoria
   (autor)     (dev)          (cross-checker) (revisor) (cyber)   (aprovador)        (auditor)
```

Cada seta é uma fronteira de confiança. Cada fronteira exige uma pessoa
**diferente** do passo anterior.

---

## Os papéis

### 1. Contribuidor / Desenvolvedor (`developer`)
Escreve o código: porta bibliotecas CUDA para backends agnósticos, cria
abstrações, escreve testes e documentação.
- **Responsabilidades:** abrir PRs pequenos e revisáveis; escrever testes que
  comprovem portabilidade em ≥2 backends; assinar todos os commits (DCO).
- **Entrega:** código + testes + nota de portabilidade.
- **Não pode:** aprovar a própria contribuição.

### 2. Analista de Cibersegurança (`security-analyst`)
Avalia riscos de segurança de cada contribuição antes do merge.
- **Responsabilidades:** revisar uso de memória, dependências, superfícies de
  ataque, segredos vazados, código que executa entrada não confiável; rodar
  SAST/scanners; classificar a contribuição em nível de risco.
- **Entrega:** parecer de segurança (aprovado / aprovado-com-ressalvas /
  bloqueado) anexado ao PR.
- **Obrigatório para:** todo código que processa entrada externa, lida com
  rede, memória de baixo nível ou dependências de terceiros.

### 3. Cross-checker (`cross-checker`)
Reproduz independentemente os resultados do desenvolvedor.
- **Responsabilidades:** rodar os testes em hardware/backend **diferente** do
  usado pelo autor; confirmar que os benchmarks de desempenho batem; verificar
  que a portabilidade declarada é real.
- **Entrega:** relatório de reprodução (ambiente usado + resultados).
- **Por que existe:** "agnóstico não testado" não é agnóstico. O cross-checker
  é a prova viva de que o código roda fora da máquina do autor.

### 4. Revisor (`reviewer`)
Avalia qualidade técnica, legibilidade, arquitetura e aderência aos padrões.
- **Responsabilidades:** revisar design, estilo, cobertura de testes, clareza;
  exigir mudanças quando necessário; garantir que o PR segue
  [CONTRIBUTING](../CONTRIBUTING.md).
- **Entrega:** review aprovando ou solicitando mudanças.
- **Mínimo:** 1 revisor para mudanças pequenas; 2 para mudanças estruturais.

### 5. Aprovador / Mantenedor (`approver` / `maintainer`)
Dá o aval final e executa (ou autoriza) o merge.
- **Responsabilidades:** confirmar que todos os gates anteriores passaram
  (cross-check ✔, revisão ✔, segurança ✔); tomar a decisão final em caso de
  divergência; responder pela saúde de um módulo/biblioteca.
- **Entrega:** merge ou rejeição fundamentada.
- **Restrição:** não pode aprovar contribuição em que atuou como autor,
  revisor único ou cross-checker.

### 6. Auditor (`auditor`)
Verifica, *após* o merge e periodicamente, que o processo foi seguido.
- **Responsabilidades:** amostrar PRs já integrados; confirmar que cada gate
  teve a pessoa certa; verificar trilha de autoria e assinaturas; reportar
  desvios de processo à governança.
- **Entrega:** relatório de auditoria periódico (público).
- **Independência:** auditores não participam do fluxo de desenvolvimento que
  auditam.

### 7. Curador de Domínio (`domain-curator`)
Mantém o roadmap de uma área (ex.: álgebra linear, visão computacional).
- **Responsabilidades:** priorizar quais bibliotecas portar; manter issues de
  "good first port"; mentorar novos contribuidores; evitar duplicação.

### 8. Documentador (`docs`)
Cuida de tutoriais, referências de API e onboarding.
- **Responsabilidades:** manter docs sincronizadas com o código; traduzir;
  reduzir a barreira de entrada de novos contribuidores.

### 9. Coordenador de Comunidade (`community`)
Cuida das pessoas, não do código.
- **Responsabilidades:** moderar discussões; aplicar o
  [Código de Conduta](../CODE_OF_CONDUCT.md); acolher novatos; organizar
  encontros e mutirões.

---

## Como se assume um papel

1. **Comece como `developer` ou `docs`.** Todos entram contribuindo.
2. **Ganhe confiança por histórico.** Papéis de verificação (`reviewer`,
   `cross-checker`, `approver`, `security-analyst`, `auditor`) são concedidos
   por mérito demonstrado, segundo [GOVERNANCE](GOVERNANCE.md).
3. **Declare-se.** Papéis são registrados publicamente em `CONTRIBUTORS.yml` e
   nos times do repositório de código.

---

## Regra de Segregação de Funções

Para uma **mesma** contribuição (PR), estas funções devem ser exercidas por
**pessoas distintas**:

| Função A      | não pode ser a mesma pessoa que | Função B          |
|---------------|:-------------------------------:|-------------------|
| Autor         | ✗                               | Cross-checker     |
| Autor         | ✗                               | Revisor (último)  |
| Autor         | ✗                               | Aprovador         |
| Aprovador     | ✗                               | Auditor (do PR)   |
| Security      | ✗                               | Autor             |

Isso garante que **nenhuma linha de código entra no ecossistema validada apenas
por quem a escreveu**. É a base da confiança da comunidade.

---

Ver também: [GOVERNANCE](GOVERNANCE.md) · [CONTRIBUTING](../CONTRIBUTING.md) ·
[SECURITY](SECURITY.md) · [ATTRIBUTION](ATTRIBUTION.md)
