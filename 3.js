document.getElementById("litery").addEventListener("click", function () {
    const s1 = document.getElementById("sl1").value;
    const s2 = document.getElementById("sl2").value;
    const wynik = document.getElementById("wyniklitery");

    const nowe1 = s2[0] + s1.slice(1);
    const nowe2 = s1[0] + s2.slice(1);

    wynik.textContent = nowe1 + " " + nowe2;
});