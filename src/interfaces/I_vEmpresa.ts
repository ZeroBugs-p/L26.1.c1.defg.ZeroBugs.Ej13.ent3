// I_vEmpresa.ts

export interface I_vEmpresa {

    // En lugar de exponer el botón HTML, exponemos una acción
        onNewWorker(callback: () => void): void;
        reportar({mayorNombre, menorNombre, mPorcent, pPromedio, sexo, montoNomina}: 
            {mayorNombre: string, menorNombre: string, mPorcent: number, pPromedio: number, sexo: string, montoNomina: number}): void;
}