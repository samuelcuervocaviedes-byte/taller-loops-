let movimientos = [100, 0, 200, 300, 0, 500];

let posicion = -1;

for (let i = 0; i < movimientos.length; i++) {

    if (movimientos[i] == 0) {
        continue;
    }

    if (movimientos[i] == 300) {
        posicion = i;
        break;
    }
}

console.log("Posición:", posicion);