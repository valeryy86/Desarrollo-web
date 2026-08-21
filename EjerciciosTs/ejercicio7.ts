//7. Crear un objeto de persona con nombre, edad, ciudad e imprimir sus valores

interface Persona {
  nombre: string;
  edad: number;
  ciudad: string;
}

const persona: Persona = {
    nombre : 'valery',
    edad : 19,
    ciudad : 'Medellin',
}

console.log(persona.nombre)
console.log(persona.edad)
console.log(persona.ciudad)

