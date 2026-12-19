/*
forEach (dispensa "Arrow function e metodi", chapter 2)
  Given the array ["latte", "pane", "uova"],
  print every product with the text "Articolo presente:".

Dato l'array ["latte", "pane", "uova"],
  stampa ogni prodotto con il testo "Articolo presente:".
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-arrow-function.html

const prodotti = ["latte", "pane", "uova"]; // array: nome al PLURALE

// per ogni prodotto di prodotti, esegui questa funzione
prodotti.forEach((prodotto) => {
  // prodotto: nome al SINGOLARE, un elemento alla volta
  console.log(`Articolo presente: ${prodotto}`); // testo DENTRO le tonde
});
