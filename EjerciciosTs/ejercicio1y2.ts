//1. Crear un array con 5 nombres de estudiantes y mostrar cada nombre en consola usando un ciclo.

const nombres_estudiantes: string[] = ['Valery', 'Mariana', 'Samuel', 'Juan', 'Eduar'];

for (const nombre of nombres_estudiantes) {
console.log(nombre)
}

//2. Imprimir cuantos estudiantes hay en el arreglo.

//Forma 1:
console.log(nombres_estudiantes.length)

// Fomra 2:

let contador:number = 0;
for (const nombre of nombres_estudiantes) {
    contador = contador + 1
}
console.log(contador)

