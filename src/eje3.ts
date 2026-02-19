class Persona {
    public nombre: string;
    public fechaNacimiento: Date;

    constructor(nombre: string, fechaNacimiento: Date) {
        this.nombre = nombre;
        this.fechaNacimiento = fechaNacimiento;
    }

    verificarEstado(): void {

        const hoy = new Date();

        let edad = hoy.getFullYear() - this.fechaNacimiento.getFullYear();

        const mesActual = hoy.getMonth();
        const mesNacimiento = this.fechaNacimiento.getMonth();

        // Ajustar edad si aún no ha cumplido años este año
        if (
            mesActual < mesNacimiento ||
            (mesActual === mesNacimiento &&
             hoy.getDate() < this.fechaNacimiento.getDate())
        ) {
            edad--;
        }

        let estado = "";

        if (edad >= 0 && edad <= 2) {
            estado = "Bebé";
        } else if (edad > 2 && edad <= 10) {
            estado = "Niño/Niña";
        } else if (edad > 10 && edad <= 14) {
            estado = "Pre Adolescente";
        } else if (edad > 14 && edad <= 17) {
            estado = "Adolescente";
        } else if (edad >= 18 && edad <= 30) {
            estado = "Joven";
        } else if (edad > 30 && edad <= 50) {
            estado = "Adulto";
        } else if (edad > 50) {
            estado = "Adulto Mayor";
        } else {
            estado = "Fecha inválida";
        }

        console.log("Nombre:", this.nombre);
        console.log("Edad:", edad);
        console.log("Estado:", estado);
    }
}


//Crear objeto
const persona1 = new Persona("lenin campos", new Date(2000, 4, 17));

// Ejecutar método
persona1.verificarEstado();