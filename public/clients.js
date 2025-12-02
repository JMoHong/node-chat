const socket = io(); // 같은 도메인에 연결

const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

// 메시지 전송
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  socket.emit('chat-message', text);
  input.value = '';
});

// 서버에서 받은 메시지 렌더링
socket.on('chat-message', (msg) => {
  const div = document.createElement('div');
  div.className = 'msg';
  div.innerHTML = `<span>[${msg.id}]</span>${msg.text}`;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
});
