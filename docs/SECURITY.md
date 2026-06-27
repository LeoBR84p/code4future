# Política de Segurança

Código produzido aqui pode rodar em infraestrutura crítica — clusters de
pesquisa, serviços de IA, sistemas de produção. Segurança é cidadã de primeira
classe, não um detalhe pós-merge.

## 1. Reportando uma vulnerabilidade

**Não abra issue pública para vulnerabilidades.** Use um destes canais privados:

- **GitHub Security Advisories:** aba "Security" → "Report a vulnerability"
  (divulgação coordenada e privada).
- **E-mail de segurança:** `security@code4future.org` *(a configurar pelo TSC;
  até lá, use o GitHub Security Advisory).*

Inclua: descrição, impacto, passos de reprodução e, se possível, uma correção
sugerida.

### Nosso compromisso
- **Confirmação** do recebimento em até 72h.
- **Avaliação inicial** em até 7 dias.
- **Divulgação coordenada** após correção, com crédito ao relator (se desejar).

## 2. O papel do Analista de Cibersegurança

Toda contribuição sensível passa por um `security-analyst` (ver
[ROLES](ROLES.md)) **antes** do merge. É obrigatório para código que:

- processa entrada não confiável;
- lida com rede, arquivos ou IPC;
- manipula memória de baixo nível / ponteiros / kernels;
- introduz ou atualiza dependências de terceiros.

O parecer (aprovado / aprovado-com-ressalvas / bloqueado) fica anexado ao PR.

## 3. Gates automáticos de segurança (CI)

O pipeline do repositório de código deve incluir:

- **SAST** (análise estática) na linguagem do módulo.
- **Scan de dependências** (vulnerabilidades conhecidas + licenças).
- **Detecção de segredos** (chaves/credenciais commitadas).
- **Verificação de DCO** e, idealmente, de assinatura de commits.
- **Fuzzing** para parsers e código que lê entrada externa (quando aplicável).

## 4. Cadeia de suprimentos (supply chain)

- Dependências fixadas por versão/hash sempre que possível.
- Apenas licenças permissivas e royalty-free (ver
  [LICENSING §4](LICENSING.md)).
- Builds reproduzíveis como meta.
- Atenção redobrada a typosquatting e a mantenedores recém-chegados em deps.

## 5. Versões suportadas

Enquanto o projeto é jovem, apenas a branch principal e a última release recebem
correções de segurança. A política será revista conforme amadurecemos.

## 6. Princípio

Um ecossistema livre que não é seguro não democratiza nada — apenas distribui
risco. Tratamos segurança como parte inseparável de "funciona".
