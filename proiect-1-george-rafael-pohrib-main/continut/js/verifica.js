function initVerifica() {
}

function verificaUtilizator() {
    var user = document.getElementById("v-utilizator").value;
    var parola = document.getElementById("v-parola").value;
    var rezultat = document.getElementById("rezultat-verificare");

    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            var utilizatori = JSON.parse(this.responseText);
            var gasit = false;
            for (var i = 0; i < utilizatori.length; i++) {
                if (utilizatori[i].utilizator === user && utilizatori[i].parola === parola) {
                    gasit = true;
                    break;
                }
            }
            if (gasit) {
                rezultat.style.color = "lightgreen";
                rezultat.textContent = "Utilizator și parolă corecte.";
            } else {
                rezultat.style.color = "salmon";
                rezultat.textContent = "Utilizator sau parolă incorecte.";
            }
        }
    };
    xhr.open("GET", "resurse/utilizatori.json", true);
    xhr.send();
}
