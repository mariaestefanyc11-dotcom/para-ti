const paginas = [
  {
    img: "fondo1.jpg",
    texto: "Sé que tu labor no es sencilla 💙\npero cada paso que das\nmarca la diferencia.."
  },
  {
    img: "fondo2.jpg",
    texto: "Admiro tu valentía,\ntu entrega y tu forma de cuidar.\nSer policía no es fácil,\npero tú lo haces con el corazón ✨"
  },
  {
    img: "fondo3.jpg",
    texto: "Aunque el día sea pesado\ny el cansancio se sienta,\ntu esencia sigue siendo fuerte\ny hermosa 🛡️💫"
  },
  {
    img: "policia.jpg",
    texto: "No te imaginas lo mucho que me gusta tu forma de ser💙"
  }
];

let actual = 0;
const imagen = document.getElementById("imagen");
const mensaje = document.getElementById("mensaje");

function mostrarPagina() {
  imagen.style.opacity = 0;

  setTimeout(() => {
    imagen.src = paginas[actual].img;
    mensaje.innerHTML = paginas[actual].texto.replace(/\n/g, "<br>");
    imagen.style.opacity = 1;
  }, 400);
}

mostrarPagina();

setInterval(() => {
  if (actual < paginas.length - 1) {
    actual++;
    mostrarPagina();
  }
}, 4200);
