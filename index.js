setInterval(function () {
    const HOY = new Date();
    let Hora = HOY.getHours();
    const Minutos = HOY.getMinutes();
    const Mes = HOY.getMonth();
    const DiaSemana = HOY.getDay();
    const Dias = HOY.getDate();
    const Minutos3 = String(Minutos).padStart(2, "0");
    const horaReal = HOY.getHours();
    const horas1 = document.getElementById("Hora2")
    const minutos2 = document.getElementById("Minutos2")
    const Segundos = document.getElementById("Segundos")
    const seconds = (HOY.getSeconds() / 60) * 360;
    const Minutes = (((HOY.getSeconds() / 60) + HOY.getMinutes()) / 60) * 360;
    const hours = ((HOY.getHours() + (HOY.getMinutes() / 60)) / 12) * 360;
    Segundos.style.transform = "rotate(" + seconds + "deg)"
    minutos2.style.transform = "rotate(" + Minutes + "deg)"
    horas1.style.transform = "rotate(" + hours + "deg)"
    const AMPM = horaReal >= 12 ? "PM" : "AM";
    Hora = horaReal % 12 || 12;
    const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]
    const Semana = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]
    document.getElementById("Hora").textContent = Hora;
    document.getElementById("Minutos").textContent = Minutos3;
    document.getElementById("Dia-Semana").textContent = Semana[DiaSemana];
    document.getElementById("Mes").textContent = MESES[Mes];
    document.getElementById("Dias").textContent = Dias;
    document.getElementById("Am").textContent = AMPM;
}, 1000);

const Boton = document.getElementById("Modos");
const cuerpo = document.getElementsByTagName("body")[0];
const Letras = document.getElementsByClassName("Mayor");
Boton.addEventListener("click", function () {
    if (cuerpo.style.backgroundColor !== "rgb(0, 0, 0)") {
        document.getElementsByTagName("body")[0].style.backgroundColor = "#000";
        document.getElementById("contenedor").style.boxShadow = "1px 5px 10px #fff";
        document.getElementById("Hora2").style.backgroundColor = "#fff";
        document.getElementsByClassName("circulo")[0].style.backgroundColor = "#fff";
        for (let n = 0; n < Letras.length; n++) {
            Letras[n].style.color = "#fff"
    }
    }
    else {
        document.getElementsByTagName("body")[0].style.backgroundColor = "#fff";
        document.getElementById("contenedor").style.boxShadow = "1px 5px 10px #000";
        document.getElementById("Hora2").style.backgroundColor = "#000";
        document.getElementsByClassName("circulo")[0].style.backgroundColor = "#000";
        for (let n = 0; n < Letras.length; n++) {
            Letras[n].style.color = "#000"
    }
    }
})