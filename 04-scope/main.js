/*
Scope (dispensa "Funzioni", chapter 4)
Write a function called convertiInEuro that converts dollars to euros
using an exchange rate.
The function must use only its parameters (no outside variables).

Scrivi una funzione chiamata convertiInEuro che converte i dollari in euro
usando un tasso di cambio.
La funzione deve usare solo i suoi parametri (nessuna variabile esterna).
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-funzioni.html

function convertiInEuro(dollaro, tasso) {
  return dollaro * tasso;
}

const inTasca = convertiInEuro(10, 0.93);

console.log(`Sono povero! In tasca ho ${inTasca} euro!`);
