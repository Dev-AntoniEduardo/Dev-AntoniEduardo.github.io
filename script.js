const $ = (s) => document.querySelector(s);
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tags = (arr) => (arr || []).map((t) => `<li>${esc(t)}</li>`).join("");

const STATUS = {
  concluido: { rotulo: "Concluído", plural: "Concluídos", ordem: 1 },
  andamento: { rotulo: "Em andamento", plural: "Em andamento", ordem: 2 },
  futuro: { rotulo: "Planejado", plural: "Planejados", ordem: 3 }
};

// ---------- Perfil ----------
$("#logo").textContent = PERFIL.nome.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
$("#nome").textContent = PERFIL.nome;
$("#titulo").textContent = PERFIL.titulo;
$("#bio").textContent = PERFIL.bio;
$("#disponivel").textContent = PERFIL.disponivel || "";
$("#sobre-texto").innerHTML = PERFIL.sobre.map((p) => `<p>${esc(p)}</p>`).join("");
$("#habilidades").innerHTML = tags(PERFIL.habilidades);
$("#estudando").innerHTML = tags(PERFIL.estudando);
$("#rodape").textContent = `© ${new Date().getFullYear()} ${PERFIL.nome} · Feito à mão e publicado com GitHub Pages`;

const cv = $("#cv");
if (PERFIL.curriculo) cv.href = PERFIL.curriculo; else cv.remove();

const { github, linkedin, instagram, email } = PERFIL.links;
const redes = [["LinkedIn", linkedin], ["GitHub", github], ["Instagram", instagram]].filter(([, u]) => u);
$("#sociais").innerHTML = redes
  .map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${n} ↗</a></li>`).join("");
$("#links").innerHTML = [
  email && `<a class="btn" href="mailto:${esc(email)}">Enviar e-mail</a>`,
  linkedin && `<a class="btn btn-sec" href="${esc(linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`
].filter(Boolean).join("");

// ---------- Projetos ----------
function linksDoProjeto(p) {
  const l = [];
  if (p.link) l.push(`<a href="${esc(p.link)}" target="_blank" rel="noopener">Ver no ar ↗</a>`);
  if (p.codigo) l.push(`<a href="${esc(p.codigo)}" target="_blank" rel="noopener">Código ↗</a>`);
  if (!l.length && p.status === "futuro") l.push(`<span class="plano">Em planejamento</span>`);
  return `<div class="card-links">${l.join("")}</div>`;
}

function card(p, i) {
  const topo = `
    <div class="card-topo">
      <span class="status ${p.status}">${STATUS[p.status]?.rotulo || esc(p.status)}</span>
      <span>${p.destaque ? "★ Destaque · " : ""}${esc(p.ano)}</span>
    </div>`;
  if (p.destaque) {
    return `
      <article class="card destaque" style="animation-delay:${i * 60}ms">
        <div class="col">
          ${topo}
          <h3>${esc(p.titulo)}</h3>
          ${p.subtitulo ? `<p class="subtitulo">${esc(p.subtitulo)}</p>` : ""}
          <p>${esc(p.descricao)}</p>
          <ul class="tags">${tags(p.tecnologias)}</ul>
          ${linksDoProjeto(p)}
        </div>
        ${p.destaques?.length ? `<ul class="lista-destaques">${p.destaques.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : ""}
      </article>`;
  }
  return `
    <article class="card" style="animation-delay:${i * 60}ms">
      ${topo}
      <h3>${esc(p.titulo)}</h3>
      <p>${esc(p.descricao)}</p>
      <ul class="tags">${tags(p.tecnologias)}</ul>
      ${linksDoProjeto(p)}
    </article>`;
}

function render(filtro = "todos") {
  const lista = projetos
    .filter((p) => filtro === "todos" || p.status === filtro)
    .sort((a, b) =>
      (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) ||
      (STATUS[a.status]?.ordem ?? 9) - (STATUS[b.status]?.ordem ?? 9) ||
      b.ano - a.ano);
  $("#grade").innerHTML = lista.length ? lista.map(card).join("") : `<p class="vazio">Nenhum projeto aqui ainda.</p>`;
}

const conta = (s) => projetos.filter((p) => s === "todos" || p.status === s).length;
$("#filtros").innerHTML = [["todos", "Todos"], ...Object.entries(STATUS).map(([k, v]) => [k, v.plural])]
  .filter(([k]) => conta(k) > 0)
  .map(([k, n], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${n}<span class="n">${conta(k)}</span></button>`)
  .join("");

$("#filtros").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  document.querySelectorAll("#filtros button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  render(b.dataset.f);
});
render();

// ---------- Menu ativo conforme a rolagem ----------
const navLinks = [...document.querySelectorAll(".nav nav a")];
const obs = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((a) => {
      const ativo = a.getAttribute("href") === `#${en.target.id}`;
      a.classList.toggle("ativo", ativo);
      ativo ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section").forEach((s) => obs.observe(s));

// ---------- Tema claro/escuro ----------
const raiz = document.documentElement;
const temaSalvo = localStorage.getItem("tema") ||
  (matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "escuro");
raiz.dataset.tema = temaSalvo;
$("#tema").addEventListener("click", () => {
  raiz.dataset.tema = raiz.dataset.tema === "claro" ? "escuro" : "claro";
  localStorage.setItem("tema", raiz.dataset.tema);
});
