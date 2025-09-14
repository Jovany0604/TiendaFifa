document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      // Aquí podrías guardar datos si quieres, por ahora solo redirige
      window.location.href = "productos.html";
    });
  }
});
