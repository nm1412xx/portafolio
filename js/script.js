
/* ========================================
   NM-DIGITAL
   SCRIPT.JS
   Archivo principal de interactividad
======================================== */


/* ========================================
   01. INICIALIZACIÓN
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeNavigation();
    initializeScrollAnimations();
    initializeProjectModals();
    initializeActiveSection();
    initializeContact();
    initializeBackToTop();
    initializeFooter();

});


/* ========================================
   02. NAVEGACIÓN RESPONSIVE
======================================== */

function initializeNavigation() {

    const header = document.querySelector(".header");
    const nav = document.querySelector(".nav");

    if (!header || !nav) return;

    let menuButton = header.querySelector(".menu-toggle");

    if (!menuButton) {

        menuButton = document.createElement("button");

        menuButton.className = "menu-toggle";
        menuButton.type = "button";

        menuButton.setAttribute("aria-label", "Abrir menú");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-controls", "main-navigation");

        menuButton.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

        header.insertBefore(menuButton, nav);

    }

    nav.id = "main-navigation";

    function closeMenu() {

        nav.classList.remove("active");
        menuButton.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menú");

    }

    function toggleMenu() {

        const isOpen = nav.classList.toggle("active");

        menuButton.classList.toggle("active", isOpen);

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );

    }

    menuButton.addEventListener("click", toggleMenu);

    nav.querySelectorAll("a[href^='#']").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("click", event => {

        const clickedInsideHeader = header.contains(event.target);

        if (!clickedInsideHeader) {
            closeMenu();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 850) {
            closeMenu();
        }

    });

}


/* ========================================
   03. ANIMACIONES AL DESPLAZARSE
======================================== */

function initializeScrollAnimations() {

    const elements = document.querySelectorAll(`
        .section-heading,
        .about-description,
        .about-card,
        .technology-card,
        .experiencia,
        .proyecto,
        .education-card,
        .contacto-item
    `);

    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    if (!("IntersectionObserver" in window)) {

        elements.forEach(element => {
            element.classList.add("visible");
        });

        return;

    }

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    elements.forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


/* ========================================
   04. MODALES DE PROYECTOS
======================================== */

function initializeProjectModals() {

    const projects = document.querySelectorAll(".proyecto");

    if (!projects.length) return;

    const modal = document.createElement("div");

    modal.className = "project-modal";

    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "modal-title");
    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `
        <div class="modal-content">

            <button
                class="modal-close"
                type="button"
                aria-label="Cerrar ventana"
            >
                &times;
            </button>

            <img class="modal-image" src="" alt="">

            <div class="modal-body">

                <span class="modal-category"></span>

                <h2 id="modal-title"></h2>

                <p class="modal-description"></p>

                <div class="modal-technologies"></div>

                <a
                    class="modal-link"
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visitar proyecto
                </a>

            </div>

        </div>
    `;

    document.body.appendChild(modal);

    const modalContent = modal.querySelector(".modal-content");
    const closeButton = modal.querySelector(".modal-close");
    const modalImage = modal.querySelector(".modal-image");
    const modalCategory = modal.querySelector(".modal-category");
    const modalTitle = modal.querySelector("#modal-title");
    const modalDescription = modal.querySelector(".modal-description");
    const modalTechnologies = modal.querySelector(".modal-technologies");
    const modalLink = modal.querySelector(".modal-link");

    let previousFocus = null;

    function openModal(project, trigger) {

        const title = project.querySelector("h3");
        const description = project.querySelector("p");
        const image = project.querySelector(".project-image img");
        const category = project.querySelector(".project-category");
        const projectLink = project.querySelector(".project-external-link");

        if (!title || !description) return;

        previousFocus = trigger;

        modalTitle.textContent = title.textContent.trim();
        modalDescription.textContent = description.textContent.trim();

        modalCategory.textContent = category
            ? category.textContent.trim()
            : "PROYECTO";

        if (image) {

            modalImage.src = image.currentSrc || image.src;
            modalImage.alt = image.alt;
            modalImage.hidden = false;

        } else {

            modalImage.removeAttribute("src");
            modalImage.alt = "";
            modalImage.hidden = true;

        }

        modalTechnologies.replaceChildren();

        const technologies = project.dataset.technologies
            ? project.dataset.technologies.split(",")
            : [];

        technologies.forEach(technology => {

            const tag = document.createElement("span");

            tag.className = "technology-tag";
            tag.textContent = technology.trim();

            modalTechnologies.appendChild(tag);

        });

        if (
            projectLink &&
            projectLink.href &&
            projectLink.getAttribute("href") !== "#"
        ) {

            modalLink.href = projectLink.href;
            modalLink.hidden = false;

        } else {

            modalLink.hidden = true;

        }

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("modal-open");

        closeButton.focus();

    }

    function closeModal() {

        if (!modal.classList.contains("active")) return;

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("modal-open");

        if (previousFocus) {
            previousFocus.focus();
        }

    }

    projects.forEach(project => {

        const link = project.querySelector(".project-link");

        if (!link) return;

        link.addEventListener("click", event => {

            event.preventDefault();

            openModal(project, link);

        });

    });

    closeButton.addEventListener("click", closeModal);

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            closeModal();
        }

    });

    document.addEventListener("keydown", event => {

        if (!modal.classList.contains("active")) return;

        if (event.key === "Escape") {

            closeModal();

        }

        if (event.key === "Tab") {

            const focusableElements = modal.querySelectorAll(
                'button:not([disabled]), a[href]:not([hidden])'
            );

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (event.shiftKey && document.activeElement === firstElement) {

                event.preventDefault();
                lastElement.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {

                event.preventDefault();
                firstElement.focus();

            }

        }

    });

}


/* ========================================
   05. NAVEGACIÓN ACTIVA
======================================== */

function initializeActiveSection() {

    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav a[href^='#']");

    if (!sections.length || !links.length) return;

    function updateActiveLink(sectionId) {

        links.forEach(link => {

            const isActive = link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {

        const visibleSections = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleSections.length) {

            updateActiveLink(visibleSections[0].target.id);

        }

    }, {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5]
    });

    sections.forEach(section => {

        observer.observe(section);

    });

}


/* ========================================
   06. CONTACTO
======================================== */

function initializeContact() {

    const emailLink = document.querySelector(
        '.contacto-item a[href^="mailto:"]'
    );

    if (!emailLink) return;

    const email = emailLink.href.replace("mailto:", "").split("?")[0];

    if (!email || email.includes("TU_CORREO")) return;

    const contactCard = emailLink.closest(".contacto-item");

    if (!contactCard) return;

    const copyButton = document.createElement("button");

    copyButton.className = "copy-email";
    copyButton.type = "button";
    copyButton.textContent = "Copiar correo";

    contactCard.appendChild(copyButton);

    copyButton.addEventListener("click", async () => {

        try {

            if (navigator.clipboard && window.isSecureContext) {

                await navigator.clipboard.writeText(email);

            } else {

                const temporaryInput = document.createElement("textarea");

                temporaryInput.value = email;
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";

                document.body.appendChild(temporaryInput);

                temporaryInput.select();

                const copied = document.execCommand("copy");

                temporaryInput.remove();

                if (!copied) {
                    throw new Error("No se pudo copiar el correo.");
                }

            }

            copyButton.textContent = "¡Correo copiado!";

        } catch (error) {

            copyButton.textContent = "No se pudo copiar";

        }

        setTimeout(() => {

            copyButton.textContent = "Copiar correo";

        }, 2000);

    });

}


/* ========================================
   07. BOTÓN VOLVER ARRIBA
======================================== */

function initializeBackToTop() {

    if (document.querySelector(".back-to-top")) return;

    const button = document.createElement("button");

    button.className = "back-to-top";
    button.type = "button";
    button.textContent = "↑";

    button.setAttribute("aria-label", "Volver al inicio");

    document.body.appendChild(button);

    function updateButton() {

        const shouldShow = window.scrollY > 400;

        button.classList.toggle("visible", shouldShow);

    }

    window.addEventListener("scroll", updateButton, {
        passive: true
    });

    updateButton();

    button.addEventListener("click", () => {

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "instant" : "smooth"
        });

    });

}


/* ========================================
   08. FOOTER
======================================== */

function initializeFooter() {

    const copyright = document.querySelector(".footer-copyright");

    if (!copyright) return;

    const currentYear = new Date().getFullYear();

    copyright.textContent =
        `© ${currentYear} NM-Digital. Todos los derechos reservados.`;

}
