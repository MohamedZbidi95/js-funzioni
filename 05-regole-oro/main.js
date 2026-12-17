/*
Golden rules (dispensa "Funzioni", chapter 5)
The function valutaStudente below does too many things.
Split it into two atomic functions:
    - one that calculates the average of the three grades;
    - one that checks if the average is sufficient (>= 6).

La funzione valutaStudente qui sotto fa troppe cose.
Dividila in due funzioni atomiche:
    - una che calcola la media dei tre voti;
    - una che verifica se la media è sufficiente (>= 6).
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-funzioni.html

// STARTING CODE (to improve)
function valutaStudente(voto1, voto2, voto3) {
  const media = (voto1 + voto2 + voto3) / 3;
  if (media >= 6) {
    return `Promosso con media ${media}`;
  } else {
    return `Bocciato con media ${media}`;
  }
}

function calcolaMedia(voto1, voto2, voto3) {
  const mediaStudente = (voto1 + voto2 + voto3) / 3;
  return mediaStudente;
}

function isSufficiente(mediaStudente) {
  if (mediaStudente >= 6) {
    return `Promosso con media ${mediaStudente}! I tuoi genitori possono smettere di fingere di non conoscerti.`;
  } else {
    return `Bocciato con media ${mediaStudente}. Tranquillo, anche Einstein… no, lui no. Ci vediamo a settembre!`;
  }
}

const mediaVoti = calcolaMedia(10, 2, 6);
const promossoObocciato = isSufficiente(mediaVoti);

console.log(promossoObocciato);
