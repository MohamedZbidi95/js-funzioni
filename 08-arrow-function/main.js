/*
  Arrow function (dispensa "Arrow function e metodi", chapter 1)
  Write a function that receives the price of a product
  and returns the final price with 22% VAT.
  Write it twice: as a classic function and as an arrow function.

  Scrivi una funzione che riceve il prezzo di un prodotto
  e restituisce il prezzo finale con l'IVA al 22%.
  Scrivila due volte: come funzione classica e come arrow function.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-arrow-function.html

function fcalcoloIva(prezzo) {
  const iva = prezzo + prezzo * 0.22;
  return iva;
}

const calcoloIva = (prezzo) => prezzo + prezzo * 0.22;

const primoProdotto = fcalcoloIva(105);
const secondoProdotto = calcoloIva(200);

console.log(
  `Con la funzione normale il prezzo finale è ${primoProdotto} €, con la arrow function è ${secondoProdotto} €.`,
);
