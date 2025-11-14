document.getElementById("obliczpole").addEventListener("click", function () {
    const a = parseFloat(document.getElementById("a").value);
    const b = parseFloat(document.getElementById("b").value);
    const c = parseFloat(document.getElementById("c").value);
    const wynik = document.getElementById("wynikpole");

    if (a + b > c && a + c > b && b + c > a) {
        const p = (a + b + c) / 2;
        const pole = Math.sqrt(p * (p - a) * (p - b) * (p - c));
        wynik.textContent = "Pole trójkąta = " + pole.toFixed(2);
    } else {
        wynik.textContent = "Z podanych boków nie sposób utworzyć trójkąta!";
    }
});