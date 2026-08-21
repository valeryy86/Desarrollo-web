//11. Crear un array de estudiantes donde cada estudiante tiene nombre, semestre y un array de materias (cada materia tiene nombre, nota). Calcular el promedio de cada estudiante y el promedio de todos los estudiantes.

interface Materia {
  nombre: string;
  nota: number;
}

interface Estudiante {
  nombre: string;
  semestre: number;
  materias: Materia[];
}

const estudiante: Estudiante[] =[
    {nombre : 'valery', semestre : 6, 
     materias:[{nombre : 'calculo', nota : 4}, {nombre : 'algoritmos', nota: 5}]
    },
    {nombre : 'sebastian', semestre: 6, 
     materias: [{nombre: 'calculo', nota: 3}, {nombre : 'algoritmos', nota: 4}]   
    }
]

let suma_general = 0
for (const est of estudiante){
    let sumaNota = 0

    for (const materia of est.materias){
        sumaNota += materia.nota;
    }
    const promedio_estudiante = sumaNota / est.materias.length;
    console.log(`Promedio de ${est.nombre}: ${promedio_estudiante}`)



    suma_general += promedio_estudiante
}

const promedio_general = suma_general / estudiante.length
console.log(`El promedio general es de ${promedio_general}`) 

//12. Imprimir el nombre de los estudiantes que tiene promedio mayor a 3.5

for (const est of estudiante){
    let sumaNota = 0

    for (const materia of est.materias){
        sumaNota += materia.nota;
    }
    const promedio_estudiante = sumaNota / est.materias.length;

    if (promedio_estudiante > 3.5){
        console.log(`El/la estudiante ${est.nombre} tiene un promedio mayor a 3.5. Promedio= ${promedio_estudiante}`)

    }
}