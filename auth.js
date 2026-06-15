document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const mensajeLogin = document.getElementById("mensajeLogin");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const clave = document.getElementById("clave").value.trim();

    if (usuario === "admin" && clave === "1234") {
      localStorage.setItem("clienteLogueadoAires", "true");
      window.location.href = "panel.html";
    } else {
      mensajeLogin.textContent = "Usuario o contraseña incorrectos.";
    }
  });
});