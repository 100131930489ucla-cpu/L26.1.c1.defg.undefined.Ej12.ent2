// controllers/CL_cEmpleado.ts
import CL_mEmpleado from '../models/Cl_mEmpleados.js';
import CL_vEmpleado from '../views/Cl_vEmpleados.js';

export default class CL_cEmpleado {
    private vista: CL_vEmpleado;
    private callback: (empleado: CL_mEmpleado | null) => void;

    constructor({ callback }: { callback: (empleado: CL_mEmpleado | null) => void }) {
        this.callback = callback;
        this.vista = new CL_vEmpleado();

        // Asignar eventos
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();

        this.vista.mostrar();
    }

    btAceptarOnClick(): void {
        const nombre = this.vista.nombre;
        const sexo = this.vista.sexo;
        const ingreso = this.vista.ingreso;


        if (!nombre || isNaN(ingreso) || ingreso <= 0) {
            alert('Complete todos los campos correctamente');
            return;
        }

        const empleado = new CL_mEmpleado(nombre, sexo,ingreso); // El ingreso se establecerá posteriormente
        this.callback(empleado);
        this.vista.ocultar();
    }

    btCancelarOnClick(): void {
        this.callback(null);
        this.vista.ocultar();
    }
}