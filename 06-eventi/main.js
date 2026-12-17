/*
Events (dispensa "Funzioni", chapter 6)
Write a function called generaNumero that returns a random integer from 1 to 6.
Write a function called tiraDado that uses it and shows the result with alert.
In the HTML, write a button that calls tiraDado when it is clicked.

Scrivi una funzione generaNumero che restituisce un intero casuale da 1 a 6.
Scrivi una funzione tiraDado che la usa e mostra il risultato con alert.
Nell'HTML, scrivi un pulsante che chiama tiraDado quando viene cliccato.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-funzioni.html

function generaNumero() {
  let numero = Math.floor(Math.random() * 6) + 1;
  return numero;
}

function tiraDado() {
  const facciaDado = generaNumero();
  alert(`tit tit tit! È uscito il numero ${facciaDado}`);
}
