export class Prestamo {
  constructor(libro, usuario) {
    this.libro = libro;
    this.usuario = usuario;
    this.fechaPrestamo = new Date();
    this.fechaDevolucion = null;
    this.multa = 0;
  }

  // Función tradicional privada (simulada con _) para calcular días
  _diasTranscurridos() {
    if (!this.fechaDevolucion) return 0;
    const diferenciaTiempo = this.fechaDevolucion.getTime() - this.fechaPrestamo.getTime();
    // Convertir milisegundos a días
    return Math.ceil(diferenciaTiempo / (1000 * 3600 * 24));
  }

  // Arrow function: Calcular multa ($2 por día extra después de 15 días)
  calcularMulta = () => {
    const dias = this._diasTranscurridos();
    const diasBase = 15;
    
    if (dias > diasBase) {
      this.multa = (dias - diasBase) * 2;
    } else {
      this.multa = 0;
    }
    return this.multa;
  };

  // Tradicional: Registrar devolución
  registrarDevolucion() {
    this.fechaDevolucion = new Date();
    this.calcularMulta();
    this.libro.devolver(); // Llama al método del libro
  }

  // Método con arrow function interna para mostrar info
  infoPrestamo() {
    const estado = () => this.fechaDevolucion ? "Devuelto" : "Activo";
    
    return `
    Préstamo:
    - Libro: ${this.libro.titulo}
    - Usuario: ${this.usuario.nombre}
    - Estado: ${estado()}
    - Multa: $${this.multa}
    `;
  }
}