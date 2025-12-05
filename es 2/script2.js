
function generanumRandomRANGE(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function sommaNumber(a, b) {
    return a + b;
}
function pariOdispari (somma2) {
    somma2 % 2 === 0{

    }
}


const pariOdispari = prompt("scegli pari o dispari");
const numeroUser = parseInt(prompt("scegli un numero da 1 a 6"));
const numeroPc = generanumRandomRANGE(1, 6);
const somma2 = sommaNumber(numeroPc, numeroUser);

console.log("Numero utente:", numeroUser);
console.log("Numero PC:", numeroPc);
console.log("Somma:", somma2);

