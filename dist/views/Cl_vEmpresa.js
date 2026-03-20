export default class CL_vEmpresa {
    constructor() {
        // Crear un div para los resultados
        this.salida = document.createElement('div');
        this.salida.id = 'resultados';
        document.body.appendChild(this.salida);
    }
    mostrarResultados(hombres, porcentaje, mayorSueldo, comparativa) {
        this.salida.innerHTML = `
            <h2>Resultados de la Empresa</h2>
            <p>Cantidad de hombres: ${hombres}</p>
            <p>Porcentaje de mujeres: ${porcentaje.toFixed(2)}%</p>
            <p>Empleado con mayor sueldo: ${mayorSueldo}</p>
            <p>Sexo más común: ${comparativa}</p>

        `;
    }
}
