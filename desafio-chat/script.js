const form = document.querySelector('#message-form');
const input = document.querySelector('#message-input');
const messages = document.querySelector('#messages');
const contacts = document.querySelectorAll('.contato');
const contactName = document.querySelector('#contact-name');
const contactStatus = document.querySelector('#contact-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const mensagem = document.createElement('div');
  mensagem.className = 'mensagem enviada';
  mensagem.innerHTML = `<p>${escapeHtml(text)}</p><time>agora <span class="marcacao-leitura">✓</span></time>`;
  messages.append(mensagem);
  input.value = '';
  messages.scrollTop = messages.scrollHeight;
});

contacts.forEach((contact) => {
  contact.addEventListener('click', () => {
    contacts.forEach((item) => item.classList.remove('ativo'));
    contact.classList.add('ativo');
    contactName.textContent = contact.dataset.name;
    contactStatus.textContent = contact.dataset.status;
  });
});

function escapeHtml(value) {
  const element = document.createElement('div');
  element.textContent = value;
  return element.innerHTML;
}
