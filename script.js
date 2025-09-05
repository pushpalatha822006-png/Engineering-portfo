// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href"))

      .scrollIntoView({ behavior: "smooth" });

  });

});

// Form Alert (demo purpose)

document.querySelector("form").addEventListener("submit", function (e) {

  e.preventDefault();

  alert("Message sent! (In a real site, connect to backend/email API)");

  this.reset();

});