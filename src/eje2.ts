class Producto {
  nombre: string;
  precioUnitario: number;
  cantidad: number;
  ivaRate: number; //  0.13 por 13%

  constructor(nombre: string, precioUnitario: number, cantidad: number, ivaRate = 0.13) {
    this.nombre = nombre;
    this.precioUnitario = precioUnitario;
    this.cantidad = cantidad;
    this.ivaRate = ivaRate;
  }

  // El parámetro descuento (porcentaje) se recibe en la función.
  calcularTotal(descuentoPercent: number): void {
    const subtotal = this.precioUnitario * this.cantidad;
    const descuento = subtotal * (descuentoPercent / 100);
    const baseImponible = subtotal - descuento;
    const iva = baseImponible * this.ivaRate;
    const total = baseImponible + iva;

    console.log(`Cantidad de producto: ${this.cantidad}`);
    console.log(`Precio: $${this.precioUnitario.toFixed(2)}`);
    console.log(`Descuento: ${descuentoPercent}%`);
    console.log(`Iva: $${iva.toFixed(2)}`);
    console.log(`Total a pagar: $${total.toFixed(2)}`);
  }
}

// Ejemplo de uso
const prod = new Producto('Camisa', 25.5, 3); // 3 unidades a $25.50 c/u
// Llamar el método pasando el porcentaje de descuento (por ejemplo 10)
prod.calcularTotal(10);
