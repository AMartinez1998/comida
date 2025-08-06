function showForm() {
      document.getElementById("reservationForm").style.display = "block";
    }

    function validateForm(event) {
      event.preventDefault();

      const guests = parseInt(document.getElementById("guests").value, 10);
      const selectedDateStr = document.getElementById("date").value;
      const selectedDate = new Date(selectedDateStr + 'T00:00');

      /* Guests: 1–20 */
      if (guests < 1 || guests > 20) {
        alert("Number of guests must be between 1 and 20.");
        return false;
      }

      /* Date: today or later */
      const today = new Date();
      today.setHours(0, 0, 0, 0);   // strip time component

      if (selectedDate < today) {
        alert("Reservation date can't be before today.");
        return false;
      }
      const message = document.getElementById("confirmationMessage");
  message.style.display = "block";

  // ✅ (Opcional) Limpiar el formulario
  document.getElementById("reservationForm").reset();

  return true;
    }
    document.addEventListener("DOMContentLoaded", () => {
  const dateInput = document.getElementById("date");
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const formatted = `${yyyy}-${mm}-${dd}`;
  dateInput.min = formatted;
});
function validateForm(event) {
      event.preventDefault();
      const form = document.getElementById("reservationForm");
    const message = document.getElementById("confirmationMessage");

    message.style.display = "none"; // Oculta mensaje anterior
    // Aquí iría tu validación personalizada

    // Mostrar mensaje y limpiar el formulario
    message.style.display = "block";
    form.reset(); // ← Esto limpia todos los campos del formulario
  }

  const formulario = document.getElementById("form-reseña");
    const listaReseñas = document.getElementById("lista-reseñas");
    const barraMedia = document.getElementById("barra-media-fill");
    const mediaTexto = document.getElementById("media-texto");

    const correosUsados = new Set();
    const puntuaciones = [];

    formulario.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value.trim().toLowerCase();
      const opinion = document.getElementById("opinion").value.trim();
      const puntuacion = parseInt(document.getElementById("puntuacion").value);

      if (correosUsados.has(email)) {
        alert("Ya has enviado una reseña con este correo.");
        return;
      }

      // Guardar reseña
      correosUsados.add(email);
      puntuaciones.push(puntuacion);

      const reseñaDiv = document.createElement("div");
      reseñaDiv.classList.add("reseña");
      reseñaDiv.innerHTML = `<strong>${email}</strong> (Puntuación: ${puntuacion}/5)<br><p>${opinion}</p>`;
      listaReseñas.prepend(reseñaDiv);

      actualizarMedia();

      formulario.reset();
    });

    function actualizarMedia() {
      const suma = puntuaciones.reduce((acc, val) => acc + val, 0);
      const media = suma / puntuaciones.length;
      const porcentaje = (media / 5) * 100;

      barraMedia.style.width = porcentaje + "%";
      mediaTexto.textContent = "Average: " + media.toFixed(2);
    }