 // Cl_vEmpresaBootstrap.ts

import { I_vEmpresa } from "../interfaces/I_vEmpresa.js";

export default class Cl_vEmpresaBootstrap implements I_vEmpresa {
    private lblMayorNombre: HTMLElement;
    private lblMenorNombre: HTMLElement;
    private lblMPorcent: HTMLElement;
    private lblPPromedio: HTMLElement;
    private lblSexo: HTMLElement;
    private lblMontoNomina: HTMLElement;
    private btNewWorker: HTMLButtonElement;
    private vista: HTMLElement;

    constructor() {

        this.vista = document.getElementById("app-bootstrap") as HTMLElement;

        this.lblMayorNombre = document.getElementById("body_lblMayorNombre") as HTMLElement;
        this.lblMenorNombre = document.getElementById("body_lblMenorNombre") as HTMLElement;
        this.lblMPorcent = document.getElementById("body_lblMPorcent") as HTMLElement;
        this.lblPPromedio = document.getElementById("body_lblPPromedio") as HTMLElement;
        this.lblSexo = document.getElementById("body_lblSexo") as HTMLElement;
        this.lblMontoNomina = document.getElementById("body_lblMontoNomina") as HTMLElement;
        this.btNewWorker = document.getElementById("body_btNewWorker") as HTMLButtonElement;
    }
    
        onNewWorker(callback: () => void): void {
            this.btNewWorker.onclick = callback;    }

        reportar({mayorNombre, menorNombre, mPorcent, pPromedio, sexo, montoNomina}: 
            {mayorNombre: string, menorNombre: string, mPorcent: number, pPromedio: number, sexo: string, montoNomina: number}): void {
            this.lblMayorNombre!.innerHTML = mayorNombre;
            this.lblMenorNombre!.innerHTML = menorNombre;
            this.lblMPorcent!.innerHTML = mPorcent.toFixed(2);
            this.lblPPromedio!.innerHTML = pPromedio.toFixed(2);
            this.lblSexo!.innerHTML = sexo;
            this.lblMontoNomina!.innerHTML = montoNomina.toString();
        }

}