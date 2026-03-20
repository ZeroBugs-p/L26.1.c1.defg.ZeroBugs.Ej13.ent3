// Cl_cEmpresa.ts
import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
export default class Cl_cEmpresa {
    mEmpresa = new Cl_mEmpresa();
    vEmpresa;
    cTrabajador;
    // Recibe la vista de la Empresa y el controlador de trabajador ya Armado
    constructor(vistaEmpresa, controladorWorker) {
        this.vEmpresa = vistaEmpresa;
        this.cTrabajador = controladorWorker;
        this.vEmpresa.onNewWorker(() => this.procesar1Worker());
    }
    procesar1Worker() {
        this.cTrabajador.solicitarWorker((t) => {
            if (t !== null) {
                this.mEmpresa.procesarTrabajador(t);
                this.vEmpresa.reportar({ mayorNombre: this.mEmpresa.mayoNombre(), menorNombre: this.mEmpresa.menorNombre(),
                    mPorcent: this.mEmpresa.mPorcent(), pPromedio: this.mEmpresa.pPromedio(), sexo: this.mEmpresa.sexo(), montoNomina: this.mEmpresa.montoNomina() });
            }
        });
    }
}
