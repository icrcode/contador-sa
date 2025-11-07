// Data final de entrega
const finalDate = new Date("2025-11-30T00:00:00").getTime(); // Altere para a data de entrega desejada

// Atualiza o contador a cada 1 milissegundo
const interval = setInterval(function() {
  // Data atual
  const now = new Date().getTime();

  // Tempo restante
  const remainingTime = finalDate - now;

  // Calcula os dias, horas, minutos, segundos e milissegundos
  const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
  const hours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
  const milliseconds = Math.floor(remainingTime % 1000);

  // Atualiza os elementos do timer no HTML
  document.getElementById("days").textContent = days + "d";
  document.getElementById("hours").textContent = hours + "h";
  document.getElementById("minutes").textContent = minutes + "m";
  document.getElementById("seconds").textContent = seconds + "s";
  document.getElementById("milliseconds").textContent = milliseconds + "ms";

  // Se o tempo acabar, exibe uma mensagem
  if (remainingTime <= 0) {
    clearInterval(interval);
    document.getElementById("countdown").innerHTML = "<h2>Entrega concluída!</h2>";
  }
}, 1);
