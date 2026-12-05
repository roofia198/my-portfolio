document.addEventListener("DOMContentLoaded", () => {

  // Current year in footer
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (menuButton && nav) {

    menuButton.addEventListener("click", () => {

      const isOpen = nav.classList.toggle("open");

      menuButton.setAttribute("aria-expanded", String(isOpen));

      menuButton.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

    });

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';

      });

    });
  }

  // Typing animation
  const typingElement = document.querySelector(".typing-text");

  const phrases = [
    "a creative learner",
    "interested in digital marketing",
    "learning web design"
  ];

  if (typingElement) {

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let deleting = true;

    const type = () => {

      const current = phrases[phraseIndex];

      if (deleting) {

        charIndex--;

        typingElement.textContent =
          current.slice(0, Math.max(0, charIndex));

        if (charIndex <= 0) {

          deleting = false;

          phraseIndex = (phraseIndex + 1) % phrases.length;

          setTimeout(type, 450);

          return;
        }

      } else {

        const nextPhrase = phrases[phraseIndex];

        charIndex++;

        typingElement.textContent =
          nextPhrase.slice(0, charIndex);

        if (charIndex >= nextPhrase.length) {

          deleting = true;

          setTimeout(type, 1500);

          return;
        }
      }

      setTimeout(type, deleting ? 45 : 75);

    };

    setTimeout(type, 1800);
  }

  // Scroll reveal animation
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));

  } else {

    revealItems.forEach(item => item.classList.add("visible"));

  }

  // Active navigation section
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          navLinks.forEach(link => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );

          });

        }

      });

    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach(section => sectionObserver.observe(section));

  }

});
