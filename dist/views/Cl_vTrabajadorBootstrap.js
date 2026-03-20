// Cl_vTrabajadorBootstrap.ts
export default class Cl_vTrabajadorBootstrap {
    inNombre;
    inSexo;
    inPeso;
    inHoraR;
    inHoraE;
    btCancelar; // Boton de Cancelar.
    btAceptar; // Boton de Aceptar.
    modal;
    constructor() {
        this.inNombre = document.getElementById("worker_inNombre");
        this.inSexo = document.getElementById("worker_inSexo");
        this.inPeso = document.getElementById("worker_inPeso");
        this.inHoraR = document.getElementById("worker_inHorasR");
        this.inHoraE = document.getElementById("worker_inHorasE");
        this.btCancelar = document.getElementById("worker_btCancelar");
        this.btAceptar = document.getElementById("worker_btAceptar");
        const elementoModal = document.getElementById("worker");
        this.modal = new bootstrap.Modal(elementoModal);
    }
    get nombre() {
        return this.inNombre.value;
    }
    get sexo() {
        return this.inSexo.value;
    }
    get peso() {
        return +this.inPeso.value;
    }
    get horasR() {
        return +this.inHoraR.value;
    }
    get horasE() {
        return +this.inHoraE.value;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inNombre.value = ""; // Se Limpia al Abrir
        this.inSexo.value = ""; // Ninguna Opción
        this.inPeso.value = "";
        this.inHoraR.value = "";
        this.inHoraE.value = "";
        this.modal.show();
    }
    ocultar() {
        this.modal.hide();
    }
}
/*
    Trabajadores Empresa
    
    Se conoce de cada uno de los trabajadores de una empresa su nombre,
número de horas trabajadas en tiempo regular y número de horas extra.

    La hora en tiempo regular se paga a 10$. y la hora en tiempo extra se paga a 25$. Se desea
que el programa genere el nombre y salario obtenido de cada trabajador; además se requiere el
monto total de nómina pagada.

    Se dispone de los siguientes datos de varios trabajadores:
(nombre, número de horas regular, números de horas extra)
(Mary, 30, 10), (José, 35,5), (Carlos, 35,0), (Pedro, 25, 10)

 */ 
