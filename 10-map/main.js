/*
  map (dispensa "Arrow function e metodi", chapter 3)
  Given the array of prices [15, 25, 35],
  create a new array with every price discounted by 10%.

  Dato l'array dei prezzi [15, 25, 35],
  crea un nuovo array con il prezzo scontato del 10%.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-arrow-function.html

const prezzi = [15, 25, 35];

const prezziScontati = prezzi.map((prezzo) => prezzo - prezzo * 0.1);

console.log(prezziScontati);
console.log(prezzi);
