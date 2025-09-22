document.getElementById('btn').addEventListener('click', function(){
  const p = document.getElementById('greeting');
  const now = new Date();
  p.textContent = `Olá! Agora são ${now.toLocaleTimeString()}. Bem-vindo(a)!`;
});
