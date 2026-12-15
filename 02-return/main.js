/*
Return (dispensa "Funzioni", chapter 2)
Write a function called calcolaEta that subtracts the birth year
from the current year and returns the result.
Save the result outside the function and print it.

Scrivi una funzione chiamata calcolaEta che sottrae l'anno di nascita
dall'anno attuale e restituisce il risultato.
Salva il risultato fuori dalla funzione e stampalo.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-funzioni.html

function calcolaEta() {
  return 2026 - 1995;
}

const age = calcolaEta();

console.log(`Ho la bellezza di ${age}!`);
