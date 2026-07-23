// ===============================
// 500 DÍAS ❤️
// ===============================

// Fotos de la historia
const fotos = [

{
image:"fotos/foto1.jpg",
text:""
},

{
image:"fotos/foto2.jpg",
text:""
},

{
image:"fotos/foto3.jpg",
text:""
},

{
image:"fotos/foto4.jpg",
text:""
},

{
image:"fotos/foto5.jpg",
text:""
},

{
image:"fotos/foto6.jpg",
text:""
},

{
image:"fotos/foto7.jpg",
text:""
},

{
image:"fotos/foto8.jpg",
text:""
},
{
image:"fotos/foto9.jpg",
text:"Esta pequeña niña crecería para convertirse en el amor de mi vida."
},
{
image:"fotos/foto10.jpg",
text:"Y este pequeño niño jamás imaginó que conocería a alguien tan especial."
}

];

// Variables
let fotoActual = 0;

// Elementos HTML
const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");
const gallery = document.getElementById("gallery");
const photo = document.getElementById("photo");
const photoMessage = document.getElementById("photoMessage");
const music = document.getElementById("music");
const finalScreen = document.getElementById("finalScreen");
const counter = document.getElementById("counter");
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const letter = document.getElementById("letter");
const typedLetter = document.getElementById("typedLetter");
// Iniciar historia
startBtn.addEventListener("click", () => {

    welcome.style.display = "none";

    gallery.style.display = "flex";

    music.volume = 0;

    music.play();

    let volumen = 0;

    const fade = setInterval(() => {

        volumen += 0.02;

        if (volumen >= 0.6) {

            volumen = 0.6;

            clearInterval(fade);

        }

        music.volume = volumen;

    }, 200);

    mostrarFoto();

});

// Mostrar fotos
function mostrarFoto(){

    photo.src = fotos[fotoActual].image;

    photoMessage.textContent = fotos[fotoActual].text;

}
gallery.addEventListener("click", () => {
    fotoActual++;

    if (fotoActual < fotos.length) {
        mostrarFoto();
    } else {
        gallery.style.display = "none";
        finalScreen.style.display = "flex";

       setTimeout(() => {

    finalScreen.style.display = "none";

    counter.style.display = "flex";

    actualizarContador();

    setInterval(actualizarContador, 1000);

    setTimeout(() => {

        counter.style.display = "none";

        letter.style.display = "flex";

        escribirCarta();

    }, 6000);

}, 4000);
    }
});
// Fecha en que comenzó su relación
const fechaInicio = new Date(2025, 2, 13, 0, 0, 0);

function actualizarContador(){
    const ahora = new Date();

    const diferencia = ahora - fechaInicio;

    const totalSegundos = Math.floor(diferencia / 1000);

    const dias = Math.floor(totalSegundos / 86400);

    const horas = Math.floor((totalSegundos % 86400) / 3600);

    const minutos = Math.floor((totalSegundos % 3600) / 60);

    const segundos = totalSegundos % 60;

    days.textContent = dias;
    hours.textContent = horas;
    minutes.textContent = minutos;
    seconds.textContent = segundos;
    console.log(dias, horas, minutos, segundos);

}
const carta = `Ya han pasado 500 días y vaya que pasaron rápido.

Experimentamos demasiado juntos: algunas cosas buenas y otras malas, pero me di cuenta de que quiero estar contigo toda mi vida.

Siempre a tu lado, a donde quiera que vayamos. Quiero seguir siendo tu novio, si tú me lo permites, por el resto de tu vida y, en un futuro, ser tu esposo y el padre de tus hijos.

Este día quiero decirte lo importante que eres para mí, porque a pesar de estar lejos y no juntos, me haces sentir muy amado y querido.

Gracias, mi amor, por todos esos bonitos recuerdos que me has regalado.

Te quiero muchísimo, mi chicletotito. 🫶❤️`;

function escribirCarta(){

    typedLetter.textContent = "";

    let i = 0;

    const maquina = setInterval(() => {

        typedLetter.textContent += carta.charAt(i);

        i++;

        if(i >= carta.length){

            clearInterval(maquina);

        }

    },45);

}
