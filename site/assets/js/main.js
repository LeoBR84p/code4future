/* Code4Future — JS do site. CC BY 4.0.
 *
 * Site 100% estático: nenhuma informação é enviada a servidor próprio.
 * O cadastro de contribuidor é encaminhado ao GitHub (issue pré-preenchida),
 * onde um mantenedor o adiciona ao CONTRIBUTORS.yml.
 */

// Ajuste aqui se o repositório mudar de owner/nome.
var C4F_REPO = "leobr84p/code4future";

// Liga os links de "Discussões" ao GitHub Discussions do repo.
(function wireDiscussions() {
  var url = "https://github.com/" + C4F_REPO + "/discussions";
  document.addEventListener("DOMContentLoaded", function () {
    var el = document.getElementById("nav-discuss");
    if (el) el.setAttribute("href", url);
  });
})();

function collectRoles() {
  var checked = document.querySelectorAll('#roles input:checked');
  return Array.prototype.map.call(checked, function (c) { return c.value; });
}

function escYaml(s) {
  if (s == null) return "";
  s = String(s).trim();
  // Cita se houver caracteres especiais de YAML.
  if (/[:#\[\]{}'",&*?|<>=!%@`]/.test(s) || s === "") return JSON.stringify(s);
  return s;
}

function buildContributorYaml(d) {
  var lines = [];
  lines.push("  - handle: " + escYaml(d.handle));
  lines.push("    name: " + escYaml(d.name));
  lines.push("    email: " + escYaml(d.email));
  lines.push("    roles: [" + d.roles.join(", ") + "]");
  if (d.tz) lines.push("    timezone: " + escYaml(d.tz));
  if (d.areas) {
    var areas = d.areas.split(",").map(function (a) { return escYaml(a); }).filter(Boolean);
    if (areas.length) lines.push("    areas: [" + areas.join(", ") + "]");
  }
  lines.push("    joined: " + new Date().toISOString().slice(0, 10));
  lines.push("    links:");
  lines.push("      github: https://github.com/" + (d.handle || "seu-usuario"));
  return lines.join("\n");
}

function readForm() {
  return {
    name: (document.getElementById("name").value || "").trim(),
    handle: (document.getElementById("handle").value || "").trim().replace(/^@/, ""),
    email: (document.getElementById("email").value || "").trim(),
    roles: collectRoles(),
    areas: (document.getElementById("areas").value || "").trim(),
    tz: (document.getElementById("tz").value || "").trim(),
    about: (document.getElementById("about").value || "").trim(),
    agreeLicense: document.getElementById("agree-license").checked,
    agreeCoc: document.getElementById("agree-coc").checked,
    agreeDco: document.getElementById("agree-dco").checked
  };
}

function validate(d) {
  if (!d.name) return "Informe seu nome.";
  if (!d.handle) return "Informe seu usuário do GitHub.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return "Informe um e-mail válido.";
  if (!d.roles.length) return "Escolha ao menos um papel.";
  if (!d.agreeLicense) return "É necessário concordar com o licenciamento livre e sem royalties.";
  if (!d.agreeCoc) return "É necessário concordar com o Código de Conduta.";
  if (!d.agreeDco) return "É necessário concordar em assinar os commits (DCO).";
  return null;
}

function refreshYaml() {
  var out = document.getElementById("yaml-out");
  if (!out) return;
  var d = readForm();
  if (!d.name && !d.handle && !d.email) { out.textContent = "  # preencha o formulário acima"; return; }
  out.textContent = buildContributorYaml(d);
}

function buildIssueUrl(d) {
  var title = "[cadastro] " + (d.handle || d.name);
  var body =
    "## Cadastro de contribuidor\n\n" +
    "- **Nome:** " + d.name + "\n" +
    "- **GitHub:** @" + d.handle + "\n" +
    "- **E-mail dos commits:** " + d.email + "\n" +
    "- **Papéis de interesse:** " + d.roles.join(", ") + "\n" +
    (d.areas ? "- **Áreas:** " + d.areas + "\n" : "") +
    (d.tz ? "- **Fuso:** " + d.tz + "\n" : "") +
    (d.about ? "\n**Sobre:**\n" + d.about + "\n" : "") +
    "\n### Concordâncias\n" +
    "- [x] Licenciamento Apache-2.0, livre e sem royalties\n" +
    "- [x] Código de Conduta\n" +
    "- [x] Commits assinados (DCO)\n\n" +
    "---\n### Trecho para CONTRIBUTORS.yml\n```yaml\n" + buildContributorYaml(d) + "\n```\n";

  var base = "https://github.com/" + C4F_REPO + "/issues/new";
  var params =
    "?template=contributor-application.yml" +
    "&labels=contributor-application" +
    "&title=" + encodeURIComponent(title) +
    "&body=" + encodeURIComponent(body);
  return base + params;
}

function initJoinForm() {
  var form = document.getElementById("join-form");
  if (!form) return;

  form.addEventListener("input", refreshYaml);
  refreshYaml();

  document.getElementById("submit-issue").addEventListener("click", function () {
    var d = readForm();
    var msg = document.getElementById("form-msg");
    var err = validate(d);
    if (err) { msg.style.color = "var(--accent-warn)"; msg.textContent = "⚠ " + err; return; }
    msg.style.color = "var(--text-dim)";
    msg.textContent = "Abrindo o GitHub em nova aba para você confirmar o cadastro...";
    window.open(buildIssueUrl(d), "_blank", "noopener");
  });

  document.getElementById("copy-yaml").addEventListener("click", function () {
    var d = readForm();
    var msg = document.getElementById("form-msg");
    var err = validate(d);
    if (err) { msg.style.color = "var(--accent-warn)"; msg.textContent = "⚠ " + err; return; }
    var text = buildContributorYaml(d);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        msg.style.color = "var(--accent)";
        msg.textContent = "✓ YAML copiado. Cole em CONTRIBUTORS.yml e abra um Pull Request.";
      });
    } else {
      msg.style.color = "var(--text-dim)";
      msg.textContent = "Copie o trecho YAML exibido abaixo do formulário.";
    }
  });
}
