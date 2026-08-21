//3. Crear un array de números y calcular la suma total

const numeros:number[] = [20,40,55,80];

let suma_total:number = 0
for (const num of numeros) {
    suma_total += num
}

console.log(suma_total)

//5. Calcular el promedio de los números del punto 3

const promedio:number= suma_total / numeros.length

console.log(promedio)

//6. Imprimir los números mayor a 50 del punto 3.

const num_mayores_50: number[]=[];

for (const num of numeros){
    if (num > 50) {
        num_mayores_50.push(num)
    } 
}

console.log(num_mayores_50)