/*
Parameters (dispensa "Funzioni", chapter 3)
Write a function called calcolaArea that receives base and height
and returns the area of the rectangle.
Do not print inside the function: save the result outside and print it.

Scrivi una funzione chiamata calcolaArea che riceve base e altezza
e restituisce l'area del rettangolo.
Non stampare dentro la funzione: salva il risultato fuori e stampalo.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-funzioni.html

function calcolaArea(base, altezza) {
  return base * altezza;
}

const area = calcolaArea(8, 23);

console.log(`L'area del rettangolo è ${area}!`);
