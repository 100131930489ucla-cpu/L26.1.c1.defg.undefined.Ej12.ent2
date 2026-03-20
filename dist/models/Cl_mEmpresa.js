import CL_mEmpleado from "./Cl_mEmpleados.js";

export default class CL_mEmpresa {
    constructor() {
        this.contHombres = 0;
        this.contMujeres = 0;
        this.totalEmpleados = 0;
        this.mayorIngreso = 0;
        this.auxNombreMayor = " ";
    }
    procesarEmpleado(empleado) {
        const sexo = empleado.sexo.trim().toLowerCase();
        if (sexo === "m") {
            this.contHombres++;
        }
        else if (sexo === "f") {
            this.contMujeres++;
        }
        this.totalEmpleados++;
        if (empleado.ingreso > this.mayorIngreso) {
            this.auxNombreMayor = empleado.nombre;
            this.mayorIngreso = empleado.ingreso;
        }
    }
    cantHombres() {
        return this.contHombres;
    }
    porcentajeMujeres() {
        if (this.totalEmpleados === 0) {
            return 0; // Evitar división por cero
        }
        return (this.contMujeres * 100) / this.totalEmpleados;
    }
    obtenerMayorIngreso() {
        if (this.auxNombreMayor === '') return 0;
        return this.mayorIngreso;
    }
    sexoMasComun() {
        if (this.contHombres > this.contMujeres) {
            return "Masculino";
        } else if (this.contMujeres > this.contHombres) {
            return "Femenino";
        } else {
            return "Igual cantidad de hombres y mujeres";
        }
    }
}
