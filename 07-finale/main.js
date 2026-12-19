/*
Final exercise (dispensa "Funzioni")
  Create a page with 3 buttons:
  1. the area of a rectangle with base 12 and height 7;
  2. roll a 6-sided die;
  3. the price of 85 euros with 22% VAT.
For each button write 2 functions:
  - an atomic one that only does the calculation;
  - one that uses it and shows the result with alert.
  Connect the functions to the buttons with onclick.

Crea una pagina con 3 pulsanti:
  1. l'area di un rettangolo con base 12 e altezza 7;
  2. tira un dado a 6 facce;
  3. il prezzo di 85 euro con IVA al 22%.
Per ogni pulsante scrivi 2 funzioni:
  - una atomica che fa solo il calcolo;
  - una che la usa e mostra il risultato con alert.
  Collega le funzioni ai pulsanti con onclick.
*/
// https://boolean-aiwd-1.netlify.app/lezioni/js-funzioni.html

// atomic: only calculates the area
function calcolaArea(base, altezza) {
  const area = base * altezza;
  return area;
}

// shows the area with alert
function mostraArea() {
  const areaRettangolo = calcolaArea(12, 7); // base 12, height 7
  alert(`L'area del rettangolo è: ${areaRettangolo}`);
}

// ===== BUTTON 2: DIE =====

// atomic: only generates a number from 1 to 6
function generaNumero() {
  return Math.floor(Math.random() * 6) + 1;
}

// shows the number with alert (a new roll at every click)
function tiraDado() {
  const facciaDado = generaNumero();
  alert(`tit tit tit! È uscito il numero ${facciaDado}`);
}

// ===== BUTTON 3: VAT =====

// atomic: only calculates the price + 22% VAT
function calcolaPrezzoConIva(prezzo) {
  const prezzoConIva = prezzo + prezzo * 0.22;
  return prezzoConIva;
}

// shows the price with alert
function mostraPrezzo() {
  const totalePiuIva = calcolaPrezzoConIva(85);
  alert(`Il totale + l'IVA al 22% è: ${totalePiuIva} €`);
}
