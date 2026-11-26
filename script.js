const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

function definirMenuAberto(aberto) {
  nav.classList.toggle("open", aberto);
  menuToggle.textContent = aberto ? "✕" : "☰";
  menuToggle.setAttribute(
    "aria-label",
    aberto ? "Fechar menu" : "Abrir menu"
  );
  menuToggle.setAttribute("aria-expanded", String(aberto));
}

if (menuToggle && nav) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    definirMenuAberto(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => definirMenuAberto(false));
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && nav.classList.contains("open")) {
      definirMenuAberto(false);
      menuToggle.focus();
    }
  });
}

const competencias = {
  administrativo: [
    {
      titulo: "Organização de rotinas",
      descricao: "Organização de tarefas, registros e apoio às atividades diárias."
    },
    {
      titulo: "Planilhas e controles",
      descricao: "Utilização de planilhas para registros e acompanhamento de informações."
    },
    {
      titulo: "Responsabilidade",
      descricao: "Comprometimento com prazos, organização e qualidade das entregas."
    }
  ],

  atendimento: [
    {
      titulo: "Relacionamento com clientes",
      descricao: "Experiência com atendimento presencial e comunicação por WhatsApp."
    },
    {
      titulo: "Comunicação",
      descricao: "Facilidade para conversar, compreender solicitações e orientar clientes."
    },
    {
      titulo: "Suporte ao cliente",
      descricao: "Apoio na resolução de dúvidas e acompanhamento de solicitações."
    }
  ],

  tecnologia: [
    {
      titulo: "Ferramentas digitais",
      descricao: "Utilização de ferramentas para organização, comunicação e produtividade."
    },
    {
      titulo: "Excel e Google Workspace",
      descricao: "Planilhas, registros e organização de informações."
    },
    {
      titulo: "Desenvolvimento web",
      descricao: "Aprendizado prático de HTML, CSS e JavaScript."
    }
  ],

  criatividade: [
    {
      titulo: "Criação de conteúdo",
      descricao: "Exploração de ferramentas de edição e criação de materiais digitais."
    },
    {
      titulo: "Canva e CapCut",
      descricao: "Utilização de ferramentas para conteúdo visual e edição de vídeos."
    },
    {
      titulo: "Iniciativa",
      descricao: "Interesse em desenvolver ideias e encontrar novas soluções."
    }
  ]
};

const tabs = document.querySelectorAll(".tab");
const skillsPanel = document.getElementById("skillsPanel");

function mostrarCompetencias(categoria) {
  const itens = competencias[categoria];

  if (!skillsPanel || !itens) {
    return;
  }

  const cartoes = itens.map((item, index) => {
    const cartao = document.createElement("div");
    cartao.className = "skill-card";

    const numero = document.createElement("span");
    numero.textContent = String(index + 1).padStart(2, "0");

    const titulo = document.createElement("h3");
    titulo.textContent = item.titulo;

    const descricao = document.createElement("p");
    descricao.textContent = item.descricao;

    cartao.append(numero, titulo, descricao);
    return cartao;
  });

  skillsPanel.replaceChildren(...cartoes);
}

tabs.forEach((tab) => {
  tab.setAttribute("aria-pressed", "false");

  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-pressed", "true");
    mostrarCompetencias(tab.dataset.tab);
  });
});

const abaInicial = document.querySelector(".tab.active") || tabs[0];

if (abaInicial) {
  abaInicial.classList.add("active");
  abaInicial.setAttribute("aria-pressed", "true");
  mostrarCompetencias(abaInicial.dataset.tab);
}
