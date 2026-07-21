let usuarios = [
    [100, -50, 200],
    [300, -100, 50],
    [500, -200, -50]
];

for (let i = 0; i < usuarios.length; i++) 

    let total = 0;

    for (let j = 0; j < usuarios[i].length; j++) {
        total = total + usuarios[i][j];
    }

    console.log("Saldo del usuario " + (i + 1) + ": " + total);