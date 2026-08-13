// ============================================
// Invitación de Bautizo — Flavia Ariana
// ============================================

// 1) Abrir la invitación al hacer clic en "VER INVITACIÓN"
const btnVer = document.getElementById('btnVer');
const portada = document.getElementById('portada');
const invitacion = document.getElementById('invitacion');

// 1b) Música de fondo
const musica = document.getElementById('musicaFondo');
const btnMusica = document.getElementById('btnMusica');
let musicaSonando = false;

function ponerMusica() {
  musica.volume = 0.5;
  musica.play().then(() => {
    musicaSonando = true;
    btnMusica.textContent = '🔊';
  }).catch(() => {
    // El navegador bloqueó el autoplay; el usuario puede activarla con el botón
    musicaSonando = false;
    btnMusica.textContent = '🔇';
  });
}

btnMusica.addEventListener('click', () => {
  if (musicaSonando) {
    musica.pause();
    musicaSonando = false;
    btnMusica.textContent = '🔇';
  } else {
    ponerMusica();
  }
});

btnVer.addEventListener('click', () => {
  invitacion.classList.add('abierta');
  invitacion.scrollIntoView({ behavior: 'smooth' });
  ponerMusica();
});

// 2) Cuenta regresiva hasta el gran día
// Fecha del bautizo: sábado 24 de octubre de 2026
const fechaBautizo = new Date('2026-10-24T00:00:00');

const elDias = document.getElementById('dias');
const elHoras = document.getElementById('horas');
const elMinutos = document.getElementById('minutos');
const elSegundos = document.getElementById('segundos');

function actualizarContador() {
  const ahora = new Date();
  const diferencia = fechaBautizo - ahora;

  if (diferencia <= 0) {
    elDias.textContent = '00';
    elHoras.textContent = '00';
    elMinutos.textContent = '00';
    elSegundos.textContent = '00';
    return;
  }

  const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
  const segundos = Math.floor((diferencia / 1000) % 60);

  elDias.textContent = String(dias).padStart(2, '0');
  elHoras.textContent = String(horas).padStart(2, '0');
  elMinutos.textContent = String(minutos).padStart(2, '0');
  elSegundos.textContent = String(segundos).padStart(2, '0');
}

actualizarContador();
setInterval(actualizarContador, 1000);
