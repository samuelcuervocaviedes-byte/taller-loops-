let movimientos = [500, -100, 250, -50, 300, -200];

let total = 0;
let cantidadRetiros = 0;

for (let i = 0; i < movimientos.length; i++) {
    total = total + movimientos[i];

    if (movimientos[i] < 0) {
        cantidadRetiros++;
    }
}

console.log("Total del mes:", total);