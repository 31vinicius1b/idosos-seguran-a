// --- AULAS 2 e 3: Modal de Ajuda ---
const modal = document.getElementById('modal-ajuda');
const btnAjuda = document.getElementById('btn-ajuda');
const btnFecharModal = document.getElementById('btn-fechar-modal');

btnAjuda.addEventListener('click', () => {
  modal.showModal(); // Abre com foco preso dentro do modal e suporte automático à tecla ESC
});

btnFecharModal.addEventListener('click', () => {
  modal.close();
  btnAjuda.focus(); // Devolve o foco ao botão que abriu o modal
});

// --- AULA 6: Tamanho das Fontes ---
let tamanhoAtual = 16;
const btnAumentar = document.getElementById('btn-aumentar');
const btnDiminuir = document.getElementById('btn-diminuir');

btnAumentar.addEventListener('click', () => {
  if (tamanhoAtual < 24) {
    tamanhoAtual += 2;
    document.documentElement.style.setProperty('--tamanho-fonte', `${tamanhoAtual}px`);
  }
});

btnDiminuir.addEventListener('click', () => {
  if (tamanhoAtual > 12) {
    tamanhoAtual -= 2;
    document.documentElement.style.setProperty('--tamanho-fonte', `${tamanhoAtual}px`);
  }
});

// --- AULA 7: Leitura em Voz Alta (Web Speech API) ---
const btnLer = document.getElementById('btn-ler');
const btnParar = document.getElementById('btn-parar');
const textoPrincipal = document.getElementById('texto-principal');

btnLer.addEventListener('click', () => {
  window.speechSynthesis.cancel(); // Evita sobrepor áudios anteriores
  const fala = new SpeechSynthesisUtterance(textoPrincipal.textContent);
  fala.lang = 'pt-BR';
  fala.rate = 1.0; // Velocidade normal
  window.speechSynthesis.speak(fala);
});

btnParar.addEventListener('click', () => {
  window.speechSynthesis.cancel();
});