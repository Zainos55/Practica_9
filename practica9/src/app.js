import { BibliotecaService } from './servicios/BibliotecaService.js';
import { Libro } from './entidades/Libro.js';
import { mostrarInfoFlecha } from './helpers/Funciones.js';

// --- PARTE 1: FLUJO ORIGINAL (Práctica Básica) ---

// Ejecuta una función flecha importada desde helpers para mostrar fecha
console.log(mostrarInfoFlecha());

// Instancia la clase principal del servicio
const biblioteca = new BibliotecaService();
console.log(biblioteca.infoSistema());

// Agrega datos iniciales (Libro y Usuario) al array del servicio
biblioteca.agregarLibro("Cien años de soledad", "García Márquez", "123456");
biblioteca.registrarUsuario("Ana Torres", "001");

// Uso de Método Estático: Crea una instancia sin usar 'new' directamente,
// utilizando una arrow function definida en la clase Libro.
const libroDemo = Libro.crearLibroDemo();
biblioteca.libros.push(libroDemo);

// Búsqueda con Callback TRADICIONAL
// Se pasa una función anónima 'function(resultados)' que se ejecutará tras la búsqueda.
biblioteca.buscarLibroPorTitulo("soledad", function(resultados) {
  console.log("-> Búsqueda libros (tradicional): " + resultados.length + " encontrado(s)");
});

// Búsqueda con Callback FLECHA (Arrow Function)
// Se pasa '(resultados) => ...' que es una sintaxis más limpia para el callback.
biblioteca.buscarUsuarioPorNombre("ana", resultados => {
  console.log("-> Búsqueda usuarios (flecha): " + resultados.length + " encontrado(s)");
});

// Demostración de métodos de instancia (interacción entre objetos)
const usuarioAna = biblioteca.usuarios[0];
const libroCien = biblioteca.libros[0];

usuarioAna.tomarPrestado(libroCien); // Método tradicional: cambia estado a no disponible
usuarioAna.devolverLibro(libroCien); // Método flecha: restaura disponibilidad
usuarioAna.mostrarHistorial();       // Muestra el log de acciones del usuario


// --- PARTE 2: EJERCICIO ENTREGABLE (Préstamos y Multas) ---

// 1. Validación con Método Estático Flecha
// Verifica si el ISBN tiene formato correcto (6 dígitos) sin instanciar un libro.
console.log(`\nValidación ISBN '123': ${Libro.validarISBN("123")}`); 
console.log(`Validación ISBN '111111': ${Libro.validarISBN("111111")}`);

// Datos nuevos para la prueba de multas
biblioteca.agregarLibro("El Principito", "Saint-Exupéry", "111111");
biblioteca.registrarUsuario("Juan Perez", "U002");

// 2. Registrar Préstamo (Arrow Function en Service)
// Crea un objeto Prestamo y lo guarda en el historial si el libro está disponible.
console.log("\n 1. Registrando Nuevo Préstamo");
const prestamo = biblioteca.registrarPrestamo("111111", "U002");

// Si el préstamo se creó exitosamente, procedemos a la simulación
if (prestamo) {
    // Muestra estado inicial (Multa $0) usando arrow function interna
    console.log(prestamo.infoPrestamo()); 

    // 3. Simulación de Asincronía con setTimeout
    // Simula que el programa "espera" 3 segundos antes de continuar,
    // representando el paso de los días en la vida real.
    console.log("\n2. Esperando devolución (Simulando 20 días en 3 segundos) ");
    
    setTimeout(() => {
        console.log("\n TIEMPO CUMPLIDO ");
        
        // Manipulación de fecha para forzar la multa:
        // Restamos 20 días a la fecha de préstamo para que al devolver hoy,
        // el sistema detecte retraso (20 días - 15 permitidos = 5 días de multa).
        const fechaPasada = new Date();
        fechaPasada.setDate(fechaPasada.getDate() - 20); 
        prestamo.fechaPrestamo = fechaPasada; 

        // 4. Registrar Devolución (Método Tradicional)
        // Calcula internamente la multa basándose en las fechas modificadas.
        prestamo.registrarDevolucion();
        console.log(prestamo.infoPrestamo()); // Muestra la multa calculada

        // 5. Buscar préstamos (Callback Tradicional)
        // Filtra los préstamos de Juan Perez y los muestra en consola.
        console.log("\n 3. Reporte Final");
        biblioteca.buscarPrestamosPorUsuario("U002", function(resultados) {
            console.log(`Préstamos encontrados para Juan: ${resultados.length}`);
            resultados.forEach(p => console.log(`   Libro: ${p.libro.titulo} | Multa: $${p.multa}`));
        });

        // 6. Calcular Totales (Arrow Function + Reduce)
        // Suma todas las multas pendientes en el array de préstamos.
        console.log(`\nTotal de multas recaudadas: $${biblioteca.calcularMultasPendientes()}`);
        
    }, 3000); // 3000 milisegundos = 3 segundos de espera
}