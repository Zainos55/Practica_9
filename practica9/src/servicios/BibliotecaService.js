import { Libro } from '../entidades/Libro.js';
import { Usuario } from '../entidades/Usuario.js';
import { Prestamo } from '../entidades/Prestamo.js'; // IMPORTANTE: Importar la nueva clase
import { formatearFechaTradicional } from '../helpers/Funciones.js';

export class BibliotecaService {
  constructor() {
    this.libros = [];
    this.usuarios = [];
    this.prestamos = []; // 1. Nueva propiedad
    this.inicioSistema = new Date();
  }

  // ... (MANTENER MÉTODOS ANTERIORES: agregarLibro, registrarUsuario, infoSistema, buscarLibro, buscarUsuario) ...

  // --- AGREGAR LO SIGUIENTE AL FINAL DE LA CLASE ---

  // 2. Arrow function: Registrar préstamo
  registrarPrestamo = (libroId, usuarioId) => {
    const libro = this.libros.find(l => l.isbn === libroId);
    const usuario = this.usuarios.find(u => u.id === usuarioId);

    if (libro && usuario && libro.estaDisponible()) {
      const nuevoPrestamo = new Prestamo(libro, usuario);
      this.prestamos.push(nuevoPrestamo);
      usuario.tomarPrestado(libro); // Actualiza historial usuario
      // libro.prestar() ya se llama dentro de usuario.tomarPrestado, 
      // pero si la lógica fuera directa: libro.prestar();
      return nuevoPrestamo;
    } else {
      console.log("No se puede realizar el préstamo (Libro no disponible o datos incorrectos)");
      return null;
    }
  };

  // 3. Tradicional con callback: Buscar préstamos
  buscarPrestamosPorUsuario(usuarioId, callback) {
    const resultados = this.prestamos.filter(p => p.usuario.id === usuarioId);
    callback(resultados);
  }

  // 4. Arrow function con reduce: Calcular total multas
  calcularMultasPendientes = () => {
    return this.prestamos.reduce((total, prestamo) => total + prestamo.multa, 0);
  };
    
    // Métodos anteriores para referencia (NO BORRAR LOS TUYOS)
    agregarLibro(titulo, autor, isbn) {
        const libro = new Libro(titulo, autor, isbn);
        this.libros.push(libro);
        return libro;
    }
    registrarUsuario = (nombre, id) => {
        const usuario = new Usuario(nombre, id);
        this.usuarios.push(usuario);
        return usuario;
    };
    infoSistema() {
        return `Sistema iniciado el: ${formatearFechaTradicional(this.inicioSistema)}`;
    }
    buscarLibroPorTitulo(titulo, callback) {
        const resultado = this.libros.filter(function(libro) {
        return libro.titulo.toLowerCase().includes(titulo.toLowerCase());
        });
        callback(resultado);
    }
    buscarUsuarioPorNombre(nombre, callback) {
        const resultado = this.usuarios.filter(user => 
        user.nombre.toLowerCase().includes(nombre.toLowerCase())
        );
        callback(resultado);
    }
}