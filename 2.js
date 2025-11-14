
document.getElementById("wyrocznia").addEventListener("click", function () {
    const wynik = document.getElementById("pytnia");
    const randomNumber = Math.floor(Math.random() * 100) + 1;

    wynik.textContent = "Prawdopodobieństwo, że tak będzie wynosi: " + randomNumber + "%";

    if (randomNumber >= 1 && randomNumber <= 33) {
        wynik.style.color = "red";
    } 
    else if (randomNumber >= 34 && randomNumber <= 66) {
        wynik.style.color = "blue";
    } 
    else {
        wynik.style.color = "green";
    }
});
