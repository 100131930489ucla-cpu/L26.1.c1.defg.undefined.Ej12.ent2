import Cl_mEmpleados from "./Cl_mEmpleados";

export default class Cl_mEmpresa {
    private  contHombres: number = 0;
    private  contMujeres: number = 0;
    private  totalEmpleados: number = 0;
    private  mayorIngreso: number = 0;
    private  auxNombreMayor: string= " ";


   
        procesarEmpleado(empleado: Cl_mEmpleados): void {
        const sexo = empleado.sexo.trim().toLowerCase();
        if (sexo === "m") {
            this.contHombres++;
        } else if (sexo === "f") {
            this.contMujeres++;
        }
            this.totalEmpleados++;

            if (empleado.ingreso > this.mayorIngreso) {
                this.auxNombreMayor = empleado.nombre;
                this.mayorIngreso = empleado.ingreso;
        
     }
   }

     cantHombres(): number {
        return this.contHombres;
     }

     porcentajeMujeres(): number {
        if (this.totalEmpleados === 0) {
            return 0; // Evitar división por cero
        }
        return (this.contMujeres * 100) / this.totalEmpleados;
     }
     
     obtenerMayorIngreso(): number {
        if (this.auxNombreMayor === '') return 0;
        return this.mayorIngreso;
     }
     
     sexoMasComun(): string {
        if (this.contHombres > this.contMujeres) {
            return "Masculino";
        } else if (this.contMujeres > this.contHombres) {
            return "Femenino";
        } else {
            return "Igual cantidad de hombres y mujeres";
        }

   }

   }



