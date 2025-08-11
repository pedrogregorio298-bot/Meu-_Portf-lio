/ Alternar Modo Claro/Escuro
const toggleBtn = document.getElementById('modo-toggle');
const body = document.body;

if (localStorage.getItem('modo') === 'dark') {
  body.classList.add('dark');
  toggleBtn.textContent = '☀️';
}

toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark');
  const modoAtual = body.classList.contains('dark') ? 'dark' : 'light';
  localStorage.setItem('modo', modoAtual);
  toggleBtn.textContent = modoAtual === 'dark' ? '☀️' : '🌙';
});

// Enviar WhatsApp
function enviarMensagem(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();
  const numero = "976199595"; // Seu número de Angola (sem o código do país)

  if (!nome || !mensagem) {
    alert("Por favor, preencha todos os campos.");
    return;
  }

  const texto = `Olá, meu nome é ${nome}. ${mensagem}`;
  const link = `https://wa.me/244${numero}?text=${encodeURIComponent(texto)}`;
  window.open(link, "_blank");
}