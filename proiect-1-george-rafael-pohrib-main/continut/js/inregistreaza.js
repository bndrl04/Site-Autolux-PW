function initInregistreaza() {
    var form = document.getElementById("form-inregistreaza");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var date = {
            utilizator: document.getElementById("username").value,
            parola: document.getElementById("parola").value,
            nume: document.getElementById("nume").value,
            prenume: document.getElementById("prenume").value,
            email: document.getElementById("email").value,
            telefon: document.getElementById("telefon").value,
            sex: document.getElementById("sex").value,
            masina_preferata: document.getElementById("masina_preferata").value,
            culoare_preferata: document.getElementById("culoare_preferata").value,
            data_nasterii: document.getElementById("data_nasterii").value,
            ora_nasterii: document.getElementById("ora_nasterii").value,
            varsta: document.getElementById("varsta").value,
            website: document.getElementById("website").value,
            descriere: document.getElementById("descriere").value
        };

        var mesaj = document.getElementById("mesaj-inregistrare");

        var xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/utilizatori", true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200 || this.status == 201) {
                    mesaj.style.color = "lightgreen";
                    mesaj.textContent = "Utilizator înregistrat cu succes!";
                    form.reset();
                } else {
                    mesaj.style.color = "salmon";
                    mesaj.textContent = "Eroare la înregistrare: " + this.responseText;
                }
            }
        };
        xhr.send(JSON.stringify(date));
    });
}
