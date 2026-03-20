// I_vTrabajador.ts

export interface I_vTrabajador {

    // Atributos de la Clase Menor
        get nombre(): string;
        get sexo(): string;
        get peso(): number;
        get horasR(): number;
        get horasE(): number;

    // Metodos de Vista y Botones
        mostrar(): void;
        ocultar(): void;

        onAceptar(callback: () => void): void;
        onCancelar(callback: () => void): void;


}