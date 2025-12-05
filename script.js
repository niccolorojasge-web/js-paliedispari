
function ePalindroma(parola) {
   return parola.split('').reverse().join('');  ; 
    console.log(parola);
    
}


let parolaUtente = prompt("inserisci una parola")
parola=parolaUtente
let result = ePalindroma (parolaUtente);
console.log(result)

if (ePalindroma(parola)===parolaUtente) {
    console.log(true);
} else {
   console.log(false) ;

}
