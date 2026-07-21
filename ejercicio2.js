const prompt = require("prompt-sync")();

let pinCorrecto = "1234";
let pinUsuario = "";

while (pinUsuario != pinCorrecto) {
    pinUsuario = prompt("Escribe tu PIN: ");

    if (pinUsuario != pinCorrecto) {
        console.log("PIN incorrecto");
    }
}

console.log("Bienvenido a Nequi");