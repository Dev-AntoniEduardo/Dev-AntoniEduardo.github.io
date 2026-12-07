const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const ROTULOS = { concluido: "Concluído", andamento: "Em andamento", futuro: "Futuro" };

// Perfil
document.title = `${PERFIL.nome} — Portfólio`;
$("#logo").textContent = PERFIL.nome.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
$("#nome").textContent = PERFIL.nome;
$("#titulo").textContent = PERFIL.titulo;
$("#bio").textContent = PERFIL.bio;
$("#sobre-texto").innerHTML = PERFIL.sobre.map((p) => `<p>${esc(p)}</p>`).join("");
$("#habilidades").innerHTML = PERFIL.habilidades.map((h) => `<li>${esc(h)}</li>`).join("");
$("#estudando").innerHTML = (PERFIL.estudando || []).map((h) => `<li>${esc(h)}</li>`).join("");
$("#rodape").textContent = `© ${new Date().getFullYear()} ${PERFIL.nome}`;

const { github, linkedin, instagram, email } = PERFIL.links;
const ext = (url, nome) => url && `<a class="btn btn-sec" href="${esc(url)}" target="_blank" rel="noopener">${nome}</a>`;
$("#links").innerHTML = [
  email && `<a class="btn" href="mailto:${esc(email)}">E-mail</a>`,
  ext(linkedin, "LinkedIn"),
  ext(github, "GitHub"),
  ext(instagram, "Instagram")
].filter(Boolean).join("");

// Projetos
function render(filtro = "todos") {
  const lista = projetos
    .filter((p) => filtro === "todos" || p.status === filtro)
    .sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) || b.ano - a.ano);

  $("#grade").innerHTML = lista.length
    ? lista.map((p, i) => `
      <article class="card ${p.destaque ? "destaque" : ""}" style="animation-delay:${i * 60}ms">
        <div class="card-topo">
          <span class="status ${p.status}">${ROTULOS[p.status] || p.status}</span>
          <span>${p.destaque ? "★ " : ""}${esc(p.ano)}</span>
        </div>
        <h4>${esc(p.titulo)}</h4>
        <p>${esc(p.descricao)}</p>
        <ul class="tags">${p.tecnologias.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <div class="card-links">
          ${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">Ver projeto ↗</a>` : ""}
          ${p.codigo ? `<a href="${esc(p.codigo)}" target="_blank" rel="noopener">Código ↗</a>` : ""}
        </div>
      </article>`).join("")
    : `<p class="vazio">Nenhum projeto aqui ainda.</p>`;
}

$("#filtros").addEventListener("click", (e) => {
  if (e.target.tagName !== "BUTTON") return;
  document.querySelectorAll("#filtros button").forEach((b) => b.classList.remove("ativo"));
  e.target.classList.add("ativo");
  render(e.target.dataset.f);
});
render();

// Tema claro/escuro
const temaSalvo = localStorage.getItem("tema");
if (temaSalvo) document.documentElement.dataset.tema = temaSalvo;
$("#tema").addEventListener("click", () => {
  const novo = document.documentElement.dataset.tema === "claro" ? "escuro" : "claro";
  document.documentElement.dataset.tema = novo;
  localStorage.setItem("tema", novo);
});
