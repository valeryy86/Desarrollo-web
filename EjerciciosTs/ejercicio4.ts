//4. Crear un array de números (mínimo 1500) y calcular la suma total (Usar aleatorios)

const numeros_ale: number[] = [];

let suma:number=0
for (let i = 0; i < 1500; i++){
    const num_generado = Math.round(Math.random() * 100);
    numeros_ale.push(num_generado);
    suma += num_generado
}

console.log (suma)