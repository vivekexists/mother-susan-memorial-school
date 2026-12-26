
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-navigation");

  function closeMenu() {
    if (!menuButton || !navigation) return;

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("open");
  }

  if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {
      const open =
        menuButton.getAttribute("aria-expanded") === "true";

      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute(
        "aria-label",
        open ? "Open navigation" : "Close navigation"
      );

      navigation.classList.toggle("open", !open);
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
      if (
        navigation.classList.contains("open") &&
        !navigation.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
  }


  // STICKY NAVBAR SHADOW

  const header = document.querySelector(".site-header");

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
  }

  updateHeader();

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });


  // SCROLL REVEAL

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealItems.forEach(item => revealObserver.observe(item));

  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }


  // ACTIVE NAVIGATION

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;

          navLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      {
        rootMargin: "-25% 0px -65% 0px"
      }
    );

    sections.forEach(section => sectionObserver.observe(section));
  }


  // FOOTER YEAR

  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // PAUSE MARQUEE WHEN TAB IS HIDDEN

  document.addEventListener("visibilitychange", () => {
    document.querySelectorAll(
      ".expertise-track, .footer-credit-track"
    ).forEach(track => {
      track.style.animationPlayState =
        document.hidden ? "paused" : "running";
    });
  });

});

document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-navigation");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {

        const open = nav.classList.toggle("active");

        toggle.classList.toggle("active", open);
        toggle.setAttribute("aria-expanded", open);

    });

    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            nav.classList.remove("active");
            toggle.classList.remove("active");
            toggle.setAttribute("aria-expanded", "false");
        });

    });

});




/* ==================================
   FLOATING DUST PARTICLE GENERATOR
================================== */

document.addEventListener("DOMContentLoaded", () => {

    const oldLayer = document.getElementById("school-bubbles");
    if (oldLayer) oldLayer.remove();

    const layer = document.createElement("div");
    layer.id = "school-bubbles";
    document.body.appendChild(layer);

    const particleCount = window.innerWidth <= 760 ? 35 : 65;

    const colors = [
        "#f3c64f",
        "#ffffff",
        "#9cc9ed"
    ];

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");
        particle.className = "school-bubble";

        const size = Math.random() * 2.5 + 1;
        const duration = Math.random() * 18 + 15;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.left = `${Math.random() * 100}%`;

        particle.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        particle.style.color = particle.style.background;

        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * -30}s`;

        layer.appendChild(particle);
    }

});


/* ==================================
   ADD SMALL FLOATING BUBBLES
================================== */

document.addEventListener("DOMContentLoaded", () => {

    const layer = document.getElementById("school-bubbles");
    if (!layer) return;

    const bubbleCount = window.innerWidth <= 760 ? 8 : 14;

    for (let i = 0; i < bubbleCount; i++) {

        const bubble = document.createElement("span");
        bubble.className = "tiny-school-bubble";

        const size = Math.random() * 9 + 5;

        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.animationDuration =
            `${Math.random() * 18 + 20}s`;
        bubble.style.animationDelay =
            `${Math.random() * -30}s`;

        layer.appendChild(bubble);
    }

});
