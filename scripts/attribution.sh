#!/usr/bin/env bash
#
# attribution.sh — Mapeamento de autoria da Code4Future.
#
# Gera um relatório de contribuição a partir do histórico Git, respeitando o
# princípio de que CADA LINHA tem um autor identificável (ver docs/ATTRIBUTION.md).
#
# O relatório NÃO é uma medida de valor — é transparência e reconhecimento.
# Número de linhas nunca define poder na governança (ver docs/GOVERNANCE.md).
#
# Uso:
#   ./scripts/attribution.sh [diretório] [--blame]
#
#   diretório   Caminho a analisar (padrão: raiz do repositório).
#   --blame     Inclui contagem de LINHAS VIVAS por autor via `git blame`
#               (mais lento; varre cada arquivo versionado).
#
# Saída: tabela legível no stdout. Combine com `> RELATORIO.md` se quiser salvar.

set -euo pipefail

TARGET="${1:-.}"
DO_BLAME=0
for arg in "$@"; do
  [ "$arg" = "--blame" ] && DO_BLAME=1
done

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Erro: execute dentro de um repositório Git." >&2
  exit 1
fi

echo "# Relatório de Atribuição — Code4Future"
echo
echo "Gerado a partir do histórico Git. Fonte de verdade da autoria."
echo

# ---------------------------------------------------------------------------
# 1) Commits e linhas adicionadas/removidas por autor (via git log)
# ---------------------------------------------------------------------------
echo "## Commits e linhas (git log)"
echo
printf "%-32s %8s %12s %12s\n" "Autor" "Commits" "Adicionadas" "Removidas"
printf "%-32s %8s %12s %12s\n" "--------------------------------" "--------" "------------" "------------"

git log --no-merges --pretty=format:'%an' -- "$TARGET" | sort | uniq -c | sort -rn | \
while read -r commits author; do
  # Soma de linhas add/del por autor (numstat ignora binários com '-')
  stats=$(git log --no-merges --author="$author" --pretty=tformat: --numstat -- "$TARGET" \
    | awk '{ if ($1 != "-") add += $1; if ($2 != "-") del += $2 } END { printf "%d %d", add+0, del+0 }')
  added=$(echo "$stats" | cut -d' ' -f1)
  removed=$(echo "$stats" | cut -d' ' -f2)
  printf "%-32s %8s %12s %12s\n" "$author" "$commits" "$added" "$removed"
done

echo

# ---------------------------------------------------------------------------
# 2) Linhas vivas por autor (via git blame) — opcional, mais lento
# ---------------------------------------------------------------------------
if [ "$DO_BLAME" -eq 1 ]; then
  echo "## Linhas vivas atualmente no código (git blame)"
  echo
  echo "Conta, para cada linha presente HOJE, quem a escreveu por último"
  echo "(ignorando commits listados em .git-blame-ignore-revs, se existir)."
  echo

  IGNORE_OPT=""
  if [ -f ".git-blame-ignore-revs" ]; then
    IGNORE_OPT="--ignore-revs-file=.git-blame-ignore-revs"
  fi

  # Itera sobre arquivos versionados (texto) e agrega autoria por linha.
  git ls-files -- "$TARGET" | while read -r f; do
    # Pula binários
    if git grep -I --quiet '' -- "$f" 2>/dev/null; then
      git blame --line-porcelain $IGNORE_OPT -- "$f" 2>/dev/null | sed -n 's/^author //p'
    fi
  done | sort | uniq -c | sort -rn | \
  while read -r lines author; do
    printf "%-32s %10s linhas\n" "$author" "$lines"
  done
  echo
fi

echo "---"
echo "Lembrete: linhas != mérito. Este relatório é reconhecimento, não ranking."
