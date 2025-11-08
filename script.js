function registerUser() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const style = document.getElementById('style').value;
  
    if (!name || !email || !password || !style) {
      alert("Preencha todos os campos!");
      return;
    }
  
    const user = { name, email, password, style };
    localStorage.setItem('holofightUser', JSON.stringify(user));
    alert("Cadastro realizado com sucesso!");
    window.location.href = "dashboard.html";
  }
  
  function loginUser() {
    const stored = JSON.parse(localStorage.getItem('holofightUser'));
    if (stored) {
      window.location.href = "dashboard.html";
    } else {
      alert("Nenhum usuário cadastrado ainda!");
    }
  }
  
  function logout() {
    localStorage.removeItem('holofightUser');
    window.location.href = "index.html";
  }
  
  function startVR() {
    alert("🔮 Iniciando modo VR... (simulação)");
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    const user = JSON.parse(localStorage.getItem('holofightUser'));
    if (user && document.getElementById("username")) {
      document.getElementById("username").textContent = user.name;
      document.getElementById("styleDisplay").textContent = user.style;
    }
  });
  