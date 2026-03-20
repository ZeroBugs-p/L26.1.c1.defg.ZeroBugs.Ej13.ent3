// Cl_mTrabajador.ts
export default class Cl_mtrabajador {
    _nombre = "";
    _sexo = "";
    _peso = 0;
    _horasR = 0;
    _horasE = 0;
    constructor({ nombre, sexo, peso, horasR, horasE } = { nombre: "", sexo: "", peso: 0, horasR: 0, horasE: 0 }) {
        this.nombre = nombre;
        this.sexo = sexo;
        this.peso = peso;
        this.horasR = horasR;
        this.horasE = horasE;
    }
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set sexo(s) {
        this._sexo = s;
    }
    get sexo() {
        return this._sexo;
    }
    set peso(p) {
        this._peso = p;
    }
    get peso() {
        return this._peso;
    }
    set horasR(hT) {
        // Validición
        if (hT < 0) {
            throw new Error("Solo Se acceptan Horas Positivas");
        }
        this._horasR = +hT;
    }
    get horasR() {
        return this._horasR;
    }
    set horasE(hE) {
        // Validación
        if (hE < 0) {
            throw new Error("Solo Se acceptan Horas Positivas");
        }
        this._horasE = +hE;
    }
    get horasE() {
        return this._horasE;
    }
    salarioR() {
        return this._horasR * 10;
    }
    salirioE() {
        return this._horasE * 25;
    }
    salarioT() {
        return this.salarioR() + this.salirioE();
    }
}
