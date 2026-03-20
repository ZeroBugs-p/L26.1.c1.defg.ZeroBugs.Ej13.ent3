// Cl_cTrabajador.ts
import Cl_mTrabajador from "../models/Cl_mTrabajador.js";
export default class Cl_cTrabajador {
    vista;
    callback;
    constructor(vista) {
        // Inicializamos Vista
        this.vista = vista;
        // El Controlador Realiza los Eventos de la Interfaz
        this.vista.onCancelar(() => this.btCancelarOnclick());
        this.vista.onAceptar(() => this.btAceptarOnclick());
    }
    // Metodo para que la Empresa llame a este Controlador
    solicitarWorker(callback) {
        this.callback = callback;
        this.vista.mostrar();
    }
    btCancelarOnclick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnclick() {
        this.callback(new Cl_mTrabajador({ nombre: this.vista.nombre, sexo: this.vista.sexo, peso: this.vista.peso, horasR: this.vista.horasR, horasE: this.vista.horasE }));
        this.vista.ocultar();
    }
}
