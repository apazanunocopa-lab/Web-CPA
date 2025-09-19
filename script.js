// script.js

document.addEventListener("DOMContentLoaded", () => {

  // --- Mostrar rol en login.html ---
  const loginTitle = document.getElementById("login-title");
  const loginSubtitle = document.getElementById("login-subtitle");

  const params = new URLSearchParams(window.location.search);
  const role = params.get("role"); // "padre" o "maestro"

  if (loginTitle && (role === "padre" || role === "maestro")) {
    loginTitle.textContent = `Login — ${role.charAt(0).toUpperCase() + role.slice(1)}`;
  }

  // --- Año dinámico en footer ---
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // --- Usuarios simulados para login ---
  const usuariosSimulados = [
    { usuario: "Pablo", contrasena: "1234", role: "padre" },
    { usuario: "maria", contrasena: "abcd", role: "maestro" }
  ];

  // --- Validación y login ---
  const form = document.getElementById("login-form");
  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      const usuarioInput = document.getElementById("usuario").value.trim();
      const contrasenaInput = document.getElementById("contrasena").value.trim();

      if (usuarioInput === "" || contrasenaInput === "") {
        alert("Por favor completa todos los campos.");
        return;
      }

      const usuarioValido = usuariosSimulados.find(u =>
        u.usuario === usuarioInput &&
        u.contrasena === contrasenaInput &&
        u.role === role
      );

      if (usuarioValido) {
        alert(`¡Login exitoso!\nUsuario: ${usuarioInput}\nRol: ${role}`);
        window.location.href = role + "_dashboard.html";
      } else {
        alert("Usuario, contraseña o rol incorrecto");
      }
    });
  }

  // --- Logout en dashboards ---
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      alert("Sesión cerrada.");
      window.location.href = "index.html";
    });
  }

});