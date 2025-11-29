import { formatearFechaFlecha } from '../helpers/Funciones.js';

export class Libro {
  constructor(titulo, autor, isbn) {
    this.titulo = titulo;
    this.autor = autor;
    this.isbn = isbn;
    this.disponible = true;
    this.fechaRegistro = new Date();
  }

  // --- MÉTODOS EXISTENTES ---
  prestar() {
    if (this.disponible) {
      this.disponible = false;
      return true;
    }
    return false;
  }

  devolver = () => {
    this.disponible = true;
    console.log(`Libro devuelto: ${this.titulo}`);
  };

  infoRegistro() {
    return `Registrado el: ${formatearFechaFlecha(this.fechaRegistro)}`;
  }

  get descripcion() {
    return `${this.titulo} - ${this.autor}`;
  }

  static crearLibroDemo = () => new Libro("Libro Demo", "Autor Demo", "000000");

  // --- NUEVOS MÉTODOS (PARTE 1) ---

  // 1. Método flecha: Días base de préstamo
  diasPrestamo = () => !this.disponible ? 15 : 0;

  // 2. Método tradicional: Disponibilidad
  estaDisponible() {
    return this.disponible;
  }

  // 3. Método estático flecha: Validar ISBN (6 dígitos numéricos)
  static validarISBN = (isbn) => /^\d{6}$/.test(isbn);
}