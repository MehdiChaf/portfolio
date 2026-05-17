// ==========================
// MENU HAMBURGER
// ==========================
function toggleMenu() {
    const nav = document.querySelector("nav ul");
    nav.classList.toggle("active");
  }
  
  // ==========================
  // SMOOTH SCROLL
  // ==========================
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
  
      const targetId = this.getAttribute("href");
      const target = document.querySelector(targetId);
  
      target.scrollIntoView({
        behavior: "smooth"
      });
    });
  });
  
  // ==========================
  // PROJECT FILTER
  // ==========================
  function filterProjects(category) {
    const projects = document.querySelectorAll("#projects article");
  
    projects.forEach(project => {
      if (category === "all" || project.dataset.category === category) {
        project.style.display = "block";
      } else {
        project.style.display = "none";
      }
    });
  }
  
  // ==========================
  // LIGHTBOX (immagini)
  // ==========================
  const images = document.querySelectorAll("#projects img");
  
  // crea lightbox
  const lightbox = document.createElement("div");
  lightbox.id = "lightbox";
  lightbox.style.position = "fixed";
  lightbox.style.top = "0";
  lightbox.style.left = "0";
  lightbox.style.width = "100%";
  lightbox.style.height = "100%";
  lightbox.style.background = "rgba(0,0,0,0.8)";
  lightbox.style.display = "none";
  lightbox.style.justifyContent = "center";
  lightbox.style.alignItems = "center";
  
  const lightboxImg = document.createElement("img");
  lightboxImg.style.maxWidth = "90%";
  lightboxImg.style.maxHeight = "80%";
  
  lightbox.appendChild(lightboxImg);
  document.body.appendChild(lightbox);
  
  // click su immagine
  images.forEach(img => {
    img.addEventListener("click", () => {
      lightbox.style.display = "flex";
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    });
  });
  
  // chiudi lightbox
  lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
  });
  
  // ==========================
  // CONTACT FORM VALIDATION
  // ==========================
  const form = document.querySelector("form");
  
  form.addEventListener("submit", function (e) {
    e.preventDefault();
  
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
  
    let valid = true;
  
    // reset
    [name, email, message].forEach(field => {
      field.style.border = "1px solid #ccc";
    });
  
    // controllo nome
    if (name.value.trim() === "") {
      name.style.border = "2px solid red";
      valid = false;
    }
  
    // controllo email
    if (!email.value.includes("@")) {
      email.style.border = "2px solid red";
      valid = false;
    }
  
    // controllo messaggio
    if (message.value.trim() === "") {
      message.style.border = "2px solid red";
      valid = false;
    }
  
    if (valid) {
      alert("Messaggio inviato con successo ✅");
      form.reset();
    } else {
      alert("Compila tutti i campi correttamente ❌");
    }
  });