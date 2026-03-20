// Cl_mTrabajador.ts

export default class Cl_mtrabajador {

    private _nombre: string = "";
    private _sexo: string = "";
    private _peso: number = 0;
    private _horasR: number = 0;
    private _horasE: number = 0;

    constructor({nombre, sexo, peso, horasR, horasE}: {nombre: string, sexo: string, peso: number, horasR: number, horasE: number} = 
        {nombre: "", sexo: "",peso: 0, horasR: 0, horasE: 0}) {

            this.nombre = nombre;
            this.sexo = sexo;
            this.peso = peso;
            this.horasR = horasR;
            this.horasE = horasE;  }

        set nombre(n: string) {
            this._nombre = n    }

        get nombre(): string {
            return this._nombre }

        set sexo(s: string) {
            this._sexo = s      }  
        
        get sexo(): string {
            return this._sexo } 
        set peso(p: number){
            this._peso = p
        }
        get peso(): number {
            return this._peso
        }

        set horasR(hT: number) {
            // Validición
                if(hT < 0) {
                    throw new Error("Solo Se acceptan Horas Positivas");    }

                    this._horasR = +hT  }

        get horasR(): number {
            return this._horasR }

        set horasE(hE: number) {
            // Validación
                if(hE < 0) {
                    throw new Error("Solo Se acceptan Horas Positivas");    }
                    
                this._horasE = +hE  }

        get horasE(): number {
            return this._horasE }

        salarioR(): number {
            return this._horasR * 10 }

        salirioE(): number {
            return this._horasE * 25    }

        salarioT(): number {
            return this.salarioR() + this.salirioE()    }

}