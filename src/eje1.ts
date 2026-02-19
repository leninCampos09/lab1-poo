class Persona {

    nombre: string;
    apellido: string;
    telefono: string;
    correo: string;
    private codIdentificacion: string;

    constructor(
        nombre: string,
        apellido: string,
        telefono: string,
        correo: string,
        codIdentificacion: string
    ) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.correo = correo;
        this.codIdentificacion = codIdentificacion;
    }
}

// Crear objeto
const persona1 = new Persona(
    "Josue",
    "Martinez",
    "7777-8888",
    "josue@email.com",
    "ABC123"
);

// Imprimir atributos públicos
console.log("Nombre:", persona1.nombre);
console.log("Apellido:", persona1.apellido);
console.log("Teléfono:", persona1.telefono);
console.log("Correo:", persona1.correo);

//Esto daría error porque es privado
// console.log("Código:", persona1.codIdentificacion);

