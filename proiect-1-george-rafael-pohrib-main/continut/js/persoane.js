function incarcaPersoane() {
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
        if (this.readyState == 4 && this.status == 200) {
            var xml = this.responseXML;
            if (!xml) {
                var parser = new DOMParser();
                xml = parser.parseFromString(this.responseText, "application/xml");
            }
            construiesteTabel(xml);
        }
    };
    xhr.open("GET", "resurse/persoane.xml", true);
    xhr.send();
}

function construiesteTabel(xml) {
    var persoane = xml.getElementsByTagName("persoana");

    var tabel = document.createElement("table");
    tabel.className = "tabel-persoane";

    var antet = document.createElement("tr");
    var coloane = ["ID", "Nume", "Prenume", "Vârsta", "Strada", "Număr", "Localitate", "Județ", "Țara"];
    for (var i = 0; i < coloane.length; i++) {
        var th = document.createElement("th");
        th.textContent = coloane[i];
        antet.appendChild(th);
    }
    tabel.appendChild(antet);

    for (var i = 0; i < persoane.length; i++) {
        var p = persoane[i];
        var rand = document.createElement("tr");

        var celule = [
            p.getAttribute("id") || "",
            getText(p, "nume"),
            getText(p, "prenume"),
            getText(p, "varsta"),
            getText(p, "strada"),
            getText(p, "numar"),
            getText(p, "localitate"),
            getText(p, "judet"),
            getText(p, "tara")
        ];

        for (var j = 0; j < celule.length; j++) {
            var td = document.createElement("td");
            td.textContent = celule[j];
            rand.appendChild(td);
        }

        tabel.appendChild(rand);
    }

    var container = document.getElementById("continut-persoane");
    if (container) {
        container.innerHTML = "";
        container.appendChild(tabel);
    }
}

function getText(parent, tag) {
    var el = parent.getElementsByTagName(tag);
    if (el.length > 0 && el[0].childNodes.length > 0) {
        return el[0].childNodes[0].nodeValue;
    }
    return "";
}
