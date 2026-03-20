// Cl_vEmpresaBootstrap.ts
export default class Cl_vEmpresaBootstrap {
    lblMayorNombre;
    lblMenorNombre;
    lblMPorcent;
    lblPPromedio;
    lblSexo;
    lblMontoNomina;
    btNewWorker;
    vista;
    constructor() {
        this.vista = document.getElementById("app-bootstrap");
        this.lblMayorNombre = document.getElementById("body_lblMayorNombre");
        this.lblMenorNombre = document.getElementById("body_lblMenorNombre");
        this.lblMPorcent = document.getElementById("body_lblMPorcent");
        this.lblPPromedio = document.getElementById("body_lblPPromedio");
        this.lblSexo = document.getElementById("body_lblSexo");
        this.lblMontoNomina = document.getElementById("body_lblMontoNomina");
        this.btNewWorker = document.getElementById("body_btNewWorker");
    }
    onNewWorker(callback) {
        this.btNewWorker.onclick = callback;
    }
    reportar({ mayorNombre, menorNombre, mPorcent, pPromedio, sexo, montoNomina }) {
        this.lblMayorNombre.innerHTML = mayorNombre;
        this.lblMenorNombre.innerHTML = menorNombre;
        this.lblMPorcent.innerHTML = mPorcent.toFixed(2);
        this.lblPPromedio.innerHTML = pPromedio.toFixed(2);
        this.lblSexo.innerHTML = sexo;
        this.lblMontoNomina.innerHTML = montoNomina.toString();
    }
}
