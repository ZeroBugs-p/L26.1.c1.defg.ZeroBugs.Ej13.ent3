// Cl_mEmpresa.ts
export default class Cl_mEmpresa {
    acSalario;
    mayor;
    auxMayorNombre;
    menor;
    auxMenorNombre;
    cntHombre;
    cntMujer;
    cntPersona;
    acPeso;
    constructor() {
        this.acSalario = 0.0;
        this.mayor = 0.0;
        this.auxMayorNombre = "";
        this.menor = Infinity;
        this.auxMenorNombre = "";
        this.cntHombre = 0;
        this.cntMujer = 0;
        this.cntPersona = 0;
        this.acPeso = 0.0;
    }
    procesarTrabajador(t) {
        this.cntPersona++;
        this.acPeso += t.peso;
        // Acumulador de SalarioRegular Y Extra
        this.acSalario += t.salarioT();
        // Mayor Salario 
        if (t.salarioT() > this.mayor) {
            this.mayor = t.salarioT();
            this.auxMayorNombre = t.nombre;
        }
        // Menor Salario
        if (t.salarioT() < this.menor) {
            this.menor = t.salarioT();
            this.auxMenorNombre = t.nombre;
        }
        // Contador de Hombres
        if (t.sexo == "Hombre") {
            this.cntHombre++;
        }
        // Contador de Mujeres
        if (t.sexo == "Mujer") {
            this.cntMujer++;
        }
    }
    mayoNombre() {
        return this.auxMayorNombre;
    }
    menorNombre() {
        return this.auxMenorNombre;
    }
    mPorcent() {
        // Validación
        if (this.acSalario > 0) {
            return (this.mayor / this.acSalario) * 100;
        }
        else
            return 0;
    }
    pPromedio() {
        if (this.cntPersona == 0) {
            return 0;
        }
        else
            return this.acPeso / this.cntPersona;
    }
    sexo() {
        // Si Hay Mas Hombres
        if (this.cntHombre > this.cntMujer) {
            return "Hombres";
        }
        // Si Hay Mas Mujeres
        else if (this.cntHombre < this.cntMujer) {
            return "Mujeres";
        }
        // Empate
        else {
            return "Misma Cantidad";
        }
    }
    montoNomina() {
        return this.acSalario;
    }
}
