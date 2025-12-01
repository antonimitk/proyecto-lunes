function mostrarMensaje() {
    alert("Aquí puedes mostrar más información de la tarjeta.");
}
// Footer: año dinámico y botón volver arriba
document.addEventListener('DOMContentLoaded', function() {
  // año automático
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // volver arriba con smooth scroll
  const backBtn = document.getElementById('back-to-top');
  if (backBtn) {
    backBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
