//8. Crear un array de productos (nombre y precio) e imprimirlos

interface Producto {
    nombre : string;
    precio : number;
    cantidad : number;    // se agrega para el punto 10
}

const productos : Producto[]=[
    {nombre:'arroz', precio:4000, cantidad : 4},
    {nombre:'papas', precio:5000, cantidad: 6},
    {nombre:'maiz', precio:2800, cantidad: 3},

]

for (const produc of productos){
    console.log(produc.nombre)
    console.log(produc.precio)
}

//9. Encontrar el producto con mayor precio del array e imprimirlo

let productoMasCaro:Producto = productos[0]!
for (const producto of productos){
    if (producto.precio > productoMasCaro.precio){
        productoMasCaro = producto
    }
}

console.log(productoMasCaro)

//10. Agregar la cantidad de unidades disponibles a cada producto y calcular el valor total de mi inventario.

let total_inventario=0
for (const pr of productos){
    total_inventario += pr.cantidad * pr.precio
}

console.log(total_inventario)