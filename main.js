class ReservaModelo{

constructor(){

this.telefonoBarberia = "51981340253";

}

generarEnlaceWhatsApp(nombre,telefono,servicio,fecha,hora){

let mensaje =
`💈 NUEVA RESERVA %0A
👤 Nombre: ${nombre}%0A
📞 Teléfono: ${telefono}%0A
✂️ Servicio: ${servicio}%0A
📅 Fecha: ${fecha}%0A
⏰ Hora: ${hora}`;

return `https://wa.me/${this.telefonoBarberia}?text=${mensaje}`;

}

}

class ReservaVista{

constructor(){

this.formulario =
document.getElementById("formReserva");

this.seccionReservas =
document.getElementById("reservas");

}

obtenerDatosDelFormulario(){

return{

nombre:
document.getElementById("nombre").value,

telefono:
document.getElementById("telefono").value,

servicio:
document.getElementById("servicio").value,

fecha:
document.getElementById("fecha").value,

hora:
document.getElementById("hora").value

};

}

hacerScroll(){

this.seccionReservas
.scrollIntoView({
behavior:'smooth'
});

}

mostrarMensaje(servicio){

alert("Seleccionaste: " + servicio);

}

mostrarConfirmacion(){

alert("✅ Reserva enviada correctamente");

}

}

class ReservaControlador{

constructor(modelo,vista){

this.modelo = modelo;
this.vista = vista;

this.inicializarEventos();

}

inicializarEventos(){

this.vista.formulario
.addEventListener("submit",(e)=>{

e.preventDefault();

this.procesarFormulario();

});

window.reservar = (servicio)=>{

this.vista.hacerScroll();

document.getElementById("servicio").value = servicio;

this.vista.mostrarMensaje(servicio);

};

}

procesarFormulario(){

const datos =
this.vista.obtenerDatosDelFormulario();

const enlace =
this.modelo.generarEnlaceWhatsApp(

datos.nombre,
datos.telefono,
datos.servicio,
datos.fecha,
datos.hora

);

window.open(enlace);

this.vista.mostrarConfirmacion();

}

}

const app = new ReservaControlador(

new ReservaModelo(),
new ReservaVista()

);