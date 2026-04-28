/* =====================
   OLIMPO PERFUMES — SCRIPT
   ===================== */

document.addEventListener("DOMContentLoaded", () => {
    /* ---------- CARROSSEL ---------- */
    const items = document.querySelectorAll(".list .item");
    const dots = document.querySelectorAll(".indicators ul li");
    const numberEl = document.querySelector(".indicators .number");
    const prevBtn = document.querySelector(".arrows .left");
    const nextBtn = document.querySelector(".arrows .right");
    const listEl = document.querySelector(".list");

    let current = 0;
    const total = items.length;
    let autoplayId = null;
    const AUTOPLAY_MS = 6000;

    const render = (i) => {
        current = (i + total) % total;
        items.forEach((it, idx) => it.classList.toggle("active", idx === current));
        dots.forEach((d, idx) => d.classList.toggle("active", idx === current));
        if (numberEl) numberEl.textContent = String(current + 1).padStart(2, "0");
    };
    const next = () => render(current + 1);
    const prev = () => render(current - 1);

    const startAutoplay = () => {
        stopAutoplay();
        autoplayId = window.setInterval(next, AUTOPLAY_MS);
    };
    const stopAutoplay = () => {
        if (autoplayId) { window.clearInterval(autoplayId); autoplayId = null; }
    };

    nextBtn?.addEventListener("click", () => { next(); startAutoplay(); });
    prevBtn?.addEventListener("click", () => { prev(); startAutoplay(); });
    dots.forEach((d, idx) =>
        d.addEventListener("click", () => { render(idx); startAutoplay(); })
    );

    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { next(); startAutoplay(); }
        if (e.key === "ArrowLeft")  { prev(); startAutoplay(); }
    });

    let touchStartX = 0;
    listEl?.addEventListener("touchstart", (e) => {
        touchStartX = e.touches[0].clientX; stopAutoplay();
    }, { passive: true });
    listEl?.addEventListener("touchend", (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        startAutoplay();
    });

    listEl?.addEventListener("mouseenter", stopAutoplay);
    listEl?.addEventListener("mouseleave", startAutoplay);
    document.addEventListener("visibilitychange", () => {
        document.hidden ? stopAutoplay() : startAutoplay();
    });

    render(0);
    startAutoplay();

    /* ---------- NAVEGAÇÃO SUAVE + LINK ATIVO ---------- */
    const navLinks = document.querySelectorAll("nav ul li[data-link]");
    const sections = ["home", "produtos", "contato"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const headerH = document.querySelector("header")?.offsetHeight ?? 0;
        const top = id === "home" ? 0 : el.getBoundingClientRect().top + window.pageYOffset - headerH + 1;
        window.scrollTo({ top, behavior: "smooth" });
    };

    navLinks.forEach((a) => {
        a.addEventListener("click", () => {
            const id = a.getAttribute("data-link");
            if (id) scrollToSection(id);
        });
    });

    document.querySelector(".logo")?.addEventListener("click", () => scrollToSection("home"));

    /* ---------- HEADER SCROLLED + LINK ATIVO ---------- */
    const header = document.querySelector("header");
    const updateOnScroll = () => {
        const y = window.scrollY;
        header?.classList.toggle("scrolled", y > 30);

        const trigger = y + (header?.offsetHeight ?? 0) + 100;
        let activeId = "home";
        sections.forEach((sec) => {
            if (sec.offsetTop <= trigger) activeId = sec.id;
        });
        navLinks.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("data-link") === activeId)
        );
    };
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();

    /* ---------- TABS DE PRODUTOS ---------- */
    const tabBtns = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".produtos-panel");
    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-tab");
            tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
            panels.forEach((p) =>
                p.classList.toggle("active", p.getAttribute("data-panel") === target)
            );
        });
    });

    /* ---------- MODAL "SAIBA MAIS" ---------- */
    const productDetails = {
        "YSL Myself": {
            tag: "Importado · Mais Vendido",
            quote: "Mais do que um perfume, uma assinatura.",
            text: "Amadeirado aromático francês com bergamota, lavanda e vetiver. Para o homem moderno que valoriza autenticidade.",
            features: ["Família: Amadeirada Aromática", "Topo: Bergamota, Mandarina", "Coração: Lavanda, Sálvia", "Fixação: 8-10h", "Volume: 100ml"]
        },
        "Asad Bourbon": {
            tag: "Árabe · Explosão de aromas",
            quote: "Intenso, marcante e irresistivelmente viciante.",
            text: "Criação árabe luxuosa com bourbon, especiarias quentes e baunilha. Deixa rastro inesquecível.",
            features: ["Família: Oriental Doce", "Topo: Bourbon, Maçã", "Coração: Canela, Cardamomo", "Fixação: 10-12h", "Volume: 100ml"]
        },
        "Le Male Elixir": {
            tag: "Importado · Luxo Invencível",
            quote: "Quente, envolvente e perigosamente viciante.",
            text: "Versão intensa do clássico Le Male. Mel, lavanda e tabaco em composição sedutora.",
            features: ["Família: Aromática Fougère", "Topo: Lavanda, Mel", "Coração: Tabaco, Baunilha", "Fixação: 10-12h", "Volume: 125ml"]
        },
        "Lattafa Khamrah": {
            tag: "Árabe · Hipnótico",
            quote: "Doce, especiado, hipnótico.",
            text: "Notas de tâmara, canela e benjoim. Um clássico moderno do oriente médio.",
            features: ["Família: Oriental Gourmand", "Topo: Tâmara, Noz-moscada", "Coração: Canela, Praliné", "Fixação: 10-12h", "Volume: 100ml"]
        },
        "Hawas": {
            tag: "Árabe · Frescor",
            quote: "Frescor marinho com alma oriental.",
            text: "Aromático aquático com bergamota, cardamomo e âmbar cinza. Versátil e elegante.",
            features: ["Família: Aromática Aquática", "Topo: Bergamota, Maçã", "Coração: Cardamomo, Junípero", "Fixação: 8-10h", "Volume: 100ml"]
        },
        "Yara": {
            tag: "Árabe · Feminino",
            quote: "Suave, feminino e envolvente.",
            text: "Floral gourmand com baunilha, gardênia e âmbar. Sucesso entre as mulheres.",
            features: ["Família: Floral Gourmand", "Topo: Tangerina", "Coração: Gardênia, Orquídea", "Fixação: 8-10h", "Volume: 100ml"]
        },
        "Dior Sauvage": {
            tag: "Importado · Ícone",
            quote: "Selvagem, magnético, atemporal.",
            text: "Bergamota da Calábria, pimenta Sichuan e ambroxan. Ícone masculino mundial.",
            features: ["Família: Aromática Fougère", "Topo: Bergamota, Pimenta", "Coração: Lavanda, Pimenta-rosa", "Fixação: 8-10h", "Volume: 100ml"]
        },
        "Bleu de Chanel": {
            tag: "Importado · Elegância",
            quote: "Liberdade em forma de fragrância.",
            text: "Amadeirado aromático com cítricos, sândalo e cedro. Elegância sem esforço.",
            features: ["Família: Amadeirada Aromática", "Topo: Limão, Hortelã", "Coração: Gengibre, Noz-moscada", "Fixação: 8-10h", "Volume: 100ml"]
        }
    };

    const modalOverlay = document.createElement("div");
    modalOverlay.className = "modal-overlay";
    modalOverlay.innerHTML = `
        <div class="modal">
            <button class="modal-close" aria-label="Fechar">×</button>
            <p class="modal-tag"></p>
            <h2 class="modal-title"></h2>
            <p class="modal-quote"></p>
            <p class="modal-text"></p>
            <ul class="modal-features"></ul>
            <button class="btn modal-cta">Encomendar agora</button>
        </div>
    `;
    document.body.appendChild(modalOverlay);

    const modalTag = modalOverlay.querySelector(".modal-tag");
    const modalTitle = modalOverlay.querySelector(".modal-title");
    const modalQuote = modalOverlay.querySelector(".modal-quote");
    const modalText = modalOverlay.querySelector(".modal-text");
    const modalFeatures = modalOverlay.querySelector(".modal-features");
    const modalClose = modalOverlay.querySelector(".modal-close");
    const modalCta = modalOverlay.querySelector(".modal-cta");

    const openModal = (productName) => {
        const data = productDetails[productName];
        if (!data) return;
        modalTag.textContent = data.tag;
        modalTitle.textContent = productName;
        modalQuote.textContent = `"${data.quote}"`;
        modalText.textContent = data.text;
        modalFeatures.innerHTML = data.features.map(f => `<li>${f}</li>`).join("");
        modalCta.onclick = () => {
            const phone = "5511999999999";
            const msg = encodeURIComponent(`Olá! Tenho interesse no perfume "${productName}" da Olimpo Perfumes.`);
            window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
        };
        modalOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
        stopAutoplay();
    };
    const closeModal = () => {
        modalOverlay.classList.remove("active");
        document.body.style.overflow = "";
        startAutoplay();
    };

    modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

    document.querySelectorAll("[data-product]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const name = btn.getAttribute("data-product");
            if (name) openModal(name);
        });
    });

    /* ---------- FORMULÁRIO DE CONTATO ---------- */
    const form = document.getElementById("contatoForm");
    const status = document.getElementById("formStatus");
    form?.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const nome = (data.get("nome") || "").toString().trim();
        const email = (data.get("email") || "").toString().trim();
        const mensagem = (data.get("mensagem") || "").toString().trim();

        if (!nome || !email || !mensagem) {
            if (status) status.textContent = "Por favor, preencha todos os campos.";
            return;
        }

        // Envia via WhatsApp
        const phone = "5511999999999";
        const msg = encodeURIComponent(
            `Olá, Olimpo Perfumes!\n\nNome: ${nome}\nE-mail: ${email}\n\nMensagem: ${mensagem}`
        );
        window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");

        if (status) status.textContent = `Obrigado, ${nome}! Sua mensagem foi encaminhada.`;
        form.reset();
        setTimeout(() => { if (status) status.textContent = ""; }, 6000);
    });

    /* ---------- ANO NO RODAPÉ ---------- */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
});