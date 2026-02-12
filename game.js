let Secretnum = Math.floor(Math.random() * 100) + 1;

function play() {
    let guess = false;

    while (!guess) {
        let gate = prompt("Adivina el número (1 a 100)");

        
        if (gate === null) {
            alert("Juego cancelado");
            return;
        }

        let Usernum = parseInt(gate);

        
        if (isNaN(Usernum)) {
            alert("Escribe un número válido");
            continue;
        }

        let difference = Math.abs(Secretnum - Usernum);

        if (difference === 0) {
            alert("lo logro señor");
            guess = true;
        } else if (difference <= 5) {
            alert("re cerca..");
        } else if (difference <= 15) {
            alert(" busque mas");
        } else {
            alert("esta mas perdido");
        }
    }
}
play()