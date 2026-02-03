import "bootstrap";
import "./style.css";

import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
    const generateCard = () => {
        const suits = ["corazon", "diamante", "trebol", "picas"];
        const icons = { corazon: "♥", diamante: "♦", trebol: "♣", picas: "♠" };
        const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

        const randomSuit = suits[Math.floor(Math.random() * suits.length)];
        const randomValue = values[Math.floor(Math.random() * values.length)];

        const card = document.getElementById("card");
        const topSuit = card.querySelector(".top-suit");
        const number = card.querySelector(".number");
        const bottomSuit = card.querySelector(".bottom-suit");

        card.className = `card ${randomSuit}`;
        topSuit.innerHTML = icons[randomSuit];
        bottomSuit.innerHTML = icons[randomSuit];
        number.innerHTML = randomValue;
    };

    generateCard();

    document.getElementById("generar-cart").addEventListener("click", generateCard);

    setInterval(generateCard, 10000);

};
