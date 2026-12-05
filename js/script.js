    "use strict";
    const students = [
      { nombre: "Araujo Inga, Mylen Anaya", foto: "001.webp", frase: "El futuro pertenece a quienes creen en sus sueños." },
      { nombre: "Bustamante Lloclla, Luis Angel", foto: "002.webp", frase: "Cada final es el comienzo de algo extraordinario." },
      { nombre: "Castellanos Mayhua, Dafne Ángeles", foto: "003.webp", frase: "Lo mejor de este viaje fue compartirlo." },
      { nombre: "De La Cruz Flores, Antonella", foto: "004.webp", frase: "Que nunca nos falten razones para volver a encontrarnos." },
      { nombre: "De La Cruz Luna, Angelica Lucia", foto: "005.webp", frase: "Los sueños se construyen paso a paso." },
      { nombre: "De La Cruz Zaravia, Jose Fernando", foto: "006.webp", frase: "Me llevo cada risa guardada en el corazón." },
      { nombre: "Fabian Casafranca, Victor Danyelo", foto: "007.webp", frase: "Juntos hicimos de cada día una historia." },
      { nombre: "Mendoza Chileno, Josue Daud", foto: "008.webp", frase: "El camino continúa, y lo mejor está por venir." },
      { nombre: "Mitma Beraun, Alexis Nestor", foto: "009.webp", frase: "La amistad es el recuerdo que siempre nos acompaña." },
      { nombre: "Moran Ticllasuca, Carlos Daniel", foto: "010.webp", frase: "Hoy celebramos todo lo que soñamos y logramos." },
      { nombre: "Ñahuincopa Cordova, Juan Marco", foto: "011.webp", frase: "Las grandes aventuras empiezan creyendo en uno mismo." },
      { nombre: "Ordoñez Hidalgo, Milagros Nicol", foto: "012.webp", frase: "Gracias por ser parte de mis mejores recuerdos." },
      { nombre: "Orihuela Aramburu, Sebastian Andre", foto: "013.webp", frase: "Que nuestros caminos siempre encuentren el camino de vuelta." },
      { nombre: "Palomino De La Cruz, Eros Juan Diego", foto: "014.webp", frase: "Un logro compartido se convierte en un recuerdo eterno." },
      { nombre: "Reza Crisostomo, Jheysson Dhitmar", foto: "015.webp", frase: "Llevamos un pedacito de esta historia a donde vayamos." },
      { nombre: "Surichaqui Juica, Álvaro Raúl", foto: "016.webp", frase: "El futuro es nuestro para imaginarlo." },
      { nombre: "Vallejos Machuca, Alexis Aquilino", foto: "017.webp", frase: "Una promoción, mil historias que contar." },
      { nombre: "Velasquez Tutaya, Brandon Paúl", foto: "018.webp", frase: "Atesoro cada momento y espero con ilusión los que vienen." },
      { nombre: "Villaba Contreras, Gabriela Jasmin", foto: "019.webp", frase: "Sigamos brillando, cada quien a su manera." },
    ];

    const integranteUrl = (file) => `images/integrante/${file}`;
    const fallbackIntegranteUrl = integranteUrl("017.webp");
    const studentsGrid = document.getElementById("studentsGrid");
    studentsGrid.innerHTML = students.map((student, index) => `
      <button class="student-card reveal" type="button" data-student="${index}" aria-label="Ver detalle de ${student.nombre}">
        <img src="${integranteUrl(student.foto)}" data-fallback="${fallbackIntegranteUrl}" alt="Retrato de ${student.nombre}" loading="lazy" decoding="async">
        <span>${student.nombre}</span>
      </button>
    `).join("");

    studentsGrid.addEventListener("error", (event) => {
      if (event.target instanceof HTMLImageElement && event.target.dataset.fallback) {
        event.target.removeAttribute("data-fallback");
        event.target.src = fallbackIntegranteUrl;
      }
    }, true);

    const envelopeScreen = document.getElementById("envelopeScreen");
    const accessButton = document.getElementById("accessButton");
    const invitation = document.getElementById("invitation");
    const musicToggle = document.getElementById("musicToggle");
    const musicLabel = document.getElementById("musicLabel");
    const ambientMusic = document.getElementById("ambientMusic");
    ambientMusic.volume = 0.75;
    let musicPlaying = false;

    ambientMusic.addEventListener("error", () => {
      console.error("No se pudo cargar invitacion.mp3.");
      musicLabel.textContent = "AUDIO NO DISPONIBLE";
    });

    async function setMusic(shouldPlay) {
      if (shouldPlay) {
        await ambientMusic.play();
        musicPlaying = true;
      } else {
        musicPlaying = false;
        ambientMusic.pause();
      }
      musicToggle.setAttribute("aria-pressed", String(musicPlaying));
      musicToggle.setAttribute("aria-label", musicPlaying ? "Pausar música ambiental" : "Reproducir música ambiental");
      musicLabel.textContent = musicPlaying ? "MÚSICA · ON" : "MÚSICA · OFF";
    }

    accessButton.addEventListener("click", () => {
      accessButton.disabled = true;
      envelopeScreen.classList.add("opening");
      setMusic(true).catch((error) => {
        console.error("No se pudo iniciar la música ambiental.", error);
        musicLabel.textContent = "AUDIO NO DISPONIBLE";
      });
      window.setTimeout(() => {
        invitation.hidden = false;
        document.body.classList.remove("locked");
        envelopeScreen.classList.add("is-gone");
        document.getElementById("inicio").focus?.({ preventScroll: true });
        initReveals();
        startCountdown();
        startCarousel();
      }, 1550);
    });

    musicToggle.addEventListener("click", () => {
      setMusic(!musicPlaying).catch((error) => {
        console.error("No se pudo cambiar la reproducción de audio.", error);
        musicLabel.textContent = "AUDIO NO DISPONIBLE";
      });
    });

    function startCountdown() {
      const target = new Date("2026-12-18T11:00:00-05:00").getTime();
      const ids = ["days", "hours", "minutes", "seconds"];
      const message = document.getElementById("countdownMessage");
      const update = () => {
        const remaining = target - Date.now();
        if (remaining <= 0) {
          ids.forEach((id) => { document.getElementById(id).textContent = "00"; });
          message.textContent = "¡Hoy celebramos juntos este gran momento!";
          return false;
        }
        const values = [
          Math.floor(remaining / 86400000),
          Math.floor((remaining / 3600000) % 24),
          Math.floor((remaining / 60000) % 60),
          Math.floor((remaining / 1000) % 60)
        ];
        ids.forEach((id, index) => { document.getElementById(id).textContent = String(values[index]).padStart(2, "0"); });
        return true;
      };
      if (update()) {
        const timer = window.setInterval(() => {
          if (!update()) window.clearInterval(timer);
        }, 1000);
      }
    }

    const dialog = document.getElementById("studentDialog");
    const modalImage = document.getElementById("modalImage");
    modalImage.addEventListener("error", () => {
      if (modalImage.dataset.fallback) {
        modalImage.removeAttribute("data-fallback");
        modalImage.src = fallbackIntegranteUrl;
      }
    });
    studentsGrid.addEventListener("click", (event) => {
      const card = event.target.closest("[data-student]");
      if (!card) return;
      const student = students[Number(card.dataset.student)];
      modalImage.removeAttribute("data-fallback");
      modalImage.src = integranteUrl(student.foto);
      modalImage.dataset.fallback = fallbackIntegranteUrl;
      modalImage.alt = `Retrato ampliado de ${student.nombre}`;
      document.getElementById("modalName").textContent = student.nombre;
      document.getElementById("modalQuote").textContent = `“${student.frase}”`;
      dialog.showModal();
      document.getElementById("closeDialog").focus();
    });
    document.getElementById("closeDialog").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let carouselTimer;
    const memoryTrack = document.getElementById("memoryTrack");
    const pauseCarousel = document.getElementById("pauseCarousel");
    function moveCarousel(direction = 1) {
      const slide = memoryTrack.querySelector(".memory-slide");
      if (!slide) return;
      const gap = parseFloat(getComputedStyle(memoryTrack).columnGap) || 0;
      const max = memoryTrack.scrollWidth - memoryTrack.clientWidth;
      const next = memoryTrack.scrollLeft + direction * (slide.getBoundingClientRect().width + gap);
      memoryTrack.scrollTo({ left: next > max - 4 ? 0 : Math.max(0, next), behavior: reduceMotion ? "auto" : "smooth" });
    }
    function startCarousel() {
      if (reduceMotion || document.hidden || pauseCarousel.getAttribute("aria-pressed") === "true") return;
      window.clearInterval(carouselTimer);
      carouselTimer = window.setInterval(() => moveCarousel(1), 5200);
    }
    document.getElementById("prevSlide").addEventListener("click", () => moveCarousel(-1));
    document.getElementById("nextSlide").addEventListener("click", () => moveCarousel(1));
    pauseCarousel.addEventListener("click", () => {
      const paused = pauseCarousel.getAttribute("aria-pressed") !== "true";
      pauseCarousel.setAttribute("aria-pressed", String(paused));
      pauseCarousel.setAttribute("aria-label", paused ? "Reanudar reproducción automática" : "Pausar reproducción automática");
      pauseCarousel.textContent = paused ? "▶" : "Ⅱ";
      if (paused) window.clearInterval(carouselTimer);
      else startCarousel();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        window.clearInterval(carouselTimer);
        if (musicPlaying) setMusic(false).catch((error) => console.error("No se pudo pausar la música.", error));
      } else if (!invitation.hidden) startCarousel();
    });
    memoryTrack.addEventListener("pointerdown", () => window.clearInterval(carouselTimer), { passive: true });
    memoryTrack.addEventListener("pointerup", startCarousel, { passive: true });

    let revealObserver;
    function initReveals() {
      const elements = document.querySelectorAll(".reveal:not(.visible)");
      if (!("IntersectionObserver" in window) || reduceMotion) {
        elements.forEach((element) => element.classList.add("visible"));
        return;
      }
      revealObserver ??= new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      elements.forEach((element, index) => {
        element.style.transitionDelay = `${Math.min(index % 5, 4) * 65}ms`;
        revealObserver.observe(element);
      });
    }

    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");
    const particles = [];
    let canvasWidth = 0;
    let canvasHeight = 0;
    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = Math.floor(canvasWidth * ratio);
      canvas.height = Math.floor(canvasHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    function drawParticles() {
      if (!ctx || reduceMotion) return;
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      particles.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += Math.sin(particle.y / 50) * 0.13;
        if (particle.y < -4) { particle.y = canvasHeight + 4; particle.x = Math.random() * canvasWidth; }
        ctx.beginPath();
        ctx.fillStyle = `rgba(235, 194, 77, ${particle.opacity})`;
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      window.requestAnimationFrame(drawParticles);
    }
    if (ctx && !reduceMotion) {
      resizeCanvas();
      for (let i = 0; i < 42; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          radius: Math.random() * 1.4 + 0.35,
          speed: Math.random() * 0.32 + 0.08,
          opacity: Math.random() * 0.45 + 0.12
        });
      }
      window.addEventListener("resize", resizeCanvas, { passive: true });
      drawParticles();
    }
