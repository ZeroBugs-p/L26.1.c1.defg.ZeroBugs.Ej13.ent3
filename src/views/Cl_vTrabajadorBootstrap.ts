// Cl_vTrabajadorBootstrap.ts

import { I_vTrabajador } from "../interfaces/I_vTrabajador.js";
    declare var bootstrap: any;

export default class Cl_vTrabajadorBootstrap implements I_vTrabajador{
    private inNombre: HTMLInputElement;
    private inSexo: HTMLSelectElement;
    private inPeso: HTMLInputElement;
    private inHoraR: HTMLInputElement;
    private inHoraE: HTMLInputElement;
    private btCancelar: HTMLButtonElement; // Boton de Cancelar.
    private btAceptar: HTMLButtonElement;  // Boton de Aceptar.
    private modal: any;

    constructor() {
        
        this.inNombre = document.getElementById("worker_inNombre") as HTMLInputElement;
        this.inSexo = document.getElementById("worker_inSexo") as HTMLSelectElement;
        this.inPeso = document.getElementById("worker_inPeso") as HTMLInputElement;
        this.inHoraR = document.getElementById("worker_inHorasR") as HTMLInputElement;
        this.inHoraE = document.getElementById("worker_inHorasE") as HTMLInputElement;
        this.btCancelar = document.getElementById("worker_btCancelar") as HTMLButtonElement;
        this.btAceptar = document.getElementById("worker_btAceptar") as HTMLButtonElement;

        const elementoModal = document.getElementById("worker");
        this.modal = new bootstrap.Modal(elementoModal);
    }

        get nombre(): string {
            return this.inNombre.value; }

        get sexo(): string {
            return this.inSexo.value;    }
        get peso(): number{
            return +this.inPeso.value;
        }

        get horasR(): number {
            return +this.inHoraR.value; }

        get horasE(): number {
            return +this.inHoraE.value; }

        onAceptar(callback: () => void): void {
            this.btAceptar.onclick = callback;    }

        onCancelar(callback: () => void): void {
            this.btCancelar.onclick = callback;     }

        mostrar(): void {
            this.inNombre.value = ""; // Se Limpia al Abrir
            this.inSexo.value = ""; // Ninguna Opción
            this.inPeso.value = "";
            this.inHoraR.value = ""; 
            this.inHoraE.value = ""
            this.modal.show();
        }

        ocultar(): void {
            this.modal.hide();  }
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