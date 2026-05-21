function initPagina() {
    afiseazaURL();
    afiseazaLocatie();
    afiseazaBrowser();
    afiseazaSistemOperare();
    afiseazaData();
    pornesteCorarul();

    initCanvas();
}

function afiseazaURL() {
    var url = window.location.href;
    document.getElementById("adresa-url").innerHTML = url;
}

function afiseazaLocatie() {
    var hostname = window.location.hostname;
    var pathname = window.location.pathname;

    var text = "";
    if (hostname !== "") {
        text = "Host: " + hostname + " | Cale: " + pathname;
    } else {
        text = "Fisier local | Cale: " + pathname;
    }
    document.getElementById("locatie").innerHTML = text;
}

function afiseazaBrowser() {
    var appName = window.navigator.appName;
    var appVersion = window.navigator.appVersion;

    document.getElementById("browser-nume").innerHTML = appName;
    document.getElementById("browser-versiune").innerHTML = appVersion;
}

function afiseazaSistemOperare() {
    var ua = window.navigator.userAgent;

    var os = "Necunoscut";

    if (ua.indexOf("Windows NT 10.0") !== -1) {
        os = "Windows 10 / 11";
    } else if (ua.indexOf("Windows NT 6.3") !== -1) {
        os = "Windows 8.1";
    } else if (ua.indexOf("Windows NT 6.1") !== -1) {
        os = "Windows 7";
    } else if (ua.indexOf("Windows") !== -1) {
        os = "Windows (alta versiune)";
    } else if (ua.indexOf("Mac OS X") !== -1) {
        os = "macOS";
    } else if (ua.indexOf("Android") !== -1) {
        os = "Android";
    } else if (ua.indexOf("iPhone") !== -1 || ua.indexOf("iPad") !== -1) {
        os = "iOS";
    } else if (ua.indexOf("Linux") !== -1) {
        os = "Linux";
    }

    document.getElementById("sistem-operare").innerHTML = os;
}

function afiseazaData() {
    var acum = new Date();

    var zile = ["Duminica", "Luni", "Marti", "Miercuri", "Joi", "Vineri", "Sambata"];
    var luni = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie",
        "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];

    var ziSaptamana = zile[acum.getDay()];
    var ziLuna = acum.getDate();
    var luna = luni[acum.getMonth()];
    var an = acum.getFullYear();

    var dataText = ziSaptamana + ", " + ziLuna + " " + luna + " " + an;
    document.getElementById("data-curenta").innerHTML = dataText;
}

function actualizeazaCeas() {
    var acum = new Date();
    var ore = adaugaZero(acum.getHours());
    var minute = adaugaZero(acum.getMinutes());
    var secunde = adaugaZero(acum.getSeconds());

    document.getElementById("ceas").innerHTML = ore + ":" + minute + ":" + secunde;
}

function pornesteCorarul() {
    actualizeazaCeas();
    setInterval(actualizeazaCeas, 1000);
}

function adaugaZero(numar) {
    if (numar < 10) {
        return "0" + numar;
    }
    return String(numar);
}

var canvas;
var ctx;

var primuClick = null;

function initCanvas() {
    canvas = document.getElementById("canvasDesen");
    ctx = canvas.getContext("2d");

    deseneazaFundal();
    deseneazaMasinaInitiala();
    deseneazaTextInitial();
}

function deseneazaFundal() {
    var gradCer = ctx.createLinearGradient(0, 0, 0, 280);
    gradCer.addColorStop(0, "#0a0a0a");
    gradCer.addColorStop(1, "#1a0a0a");
    ctx.fillStyle = gradCer;
    ctx.fillRect(0, 0, 700, 400);

    ctx.fillStyle = "#2a2a2a";
    ctx.fillRect(0, 300, 700, 100);

    ctx.strokeStyle = "#d4a843";
    ctx.lineWidth = 3;
    ctx.setLineDash([40, 20]);
    ctx.beginPath();
    ctx.moveTo(0, 350);
    ctx.lineTo(700, 350);
    ctx.stroke();
    ctx.setLineDash([]);
}

function deseneazaMasinaInitiala() {
    var gradMasina = ctx.createLinearGradient(0, 230, 0, 300);
    gradMasina.addColorStop(0, "#c0392b");
    gradMasina.addColorStop(1, "#7b241c");
    ctx.fillStyle = gradMasina;
    ctx.beginPath();
    ctx.roundRect(100, 240, 460, 65, 10);
    ctx.fill();

    ctx.fillStyle = gradMasina;
    ctx.beginPath();
    ctx.moveTo(185, 240);
    ctx.lineTo(220, 175);
    ctx.lineTo(430, 165);
    ctx.lineTo(510, 240);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(150, 220, 255, 0.35)";
    ctx.beginPath();
    ctx.moveTo(230, 235);
    ctx.lineTo(255, 185);
    ctx.lineTo(415, 176);
    ctx.lineTo(495, 235);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.arc(205, 302, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#888888";
    ctx.beginPath();
    ctx.arc(205, 302, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.arc(475, 302, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#888888";
    ctx.beginPath();
    ctx.arc(475, 302, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffcc";
    ctx.strokeStyle = "#d4a843";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(555, 262, 20, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "rgba(212, 168, 67, 0.6)";
    ctx.lineWidth = 2;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(112, 262);
    ctx.lineTo(550, 262);
    ctx.stroke();
}

function deseneazaTextInitial() {
    ctx.font = "bold 22px 'Georgia', serif";
    ctx.fillStyle = "#d4a843";
    ctx.textAlign = "center";
    ctx.fillText("LuxAuto", 350, 390);

    ctx.font = "13px 'Arial', sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fillText("Desenati dreptunghiuri peste aceasta ilustratie", 350, 145);
}

function handleCanvasClick(event) {
    var rect = canvas.getBoundingClientRect();
    var x = event.clientX - rect.left;
    var y = event.clientY - rect.top;

    var statusEl = document.getElementById("canvas-status");

    if (primuClick === null) {
        primuClick = { x: x, y: y };

        statusEl.innerHTML = "Primul colt setat la (" + Math.round(x) + ", " + Math.round(y) + "). Acum click pentru coltul opus.";
        statusEl.className = "canvas-status canvas-status--activ";

    } else {
        var x1 = primuClick.x;
        var y1 = primuClick.y;
        var x2 = x;
        var y2 = y;

        var rx = Math.min(x1, x2);
        var ry = Math.min(y1, y2);
        var rw = Math.abs(x2 - x1);
        var rh = Math.abs(y2 - y1);

        var culoareUmplere = document.getElementById("culoare-umplere").value;
        var culoareContur = document.getElementById("culoare-contur").value;

        ctx.fillStyle = culoareUmplere;
        ctx.fillRect(rx, ry, rw, rh);

        ctx.strokeStyle = culoareContur;
        ctx.lineWidth = 2;
        ctx.strokeRect(rx, ry, rw, rh);

        primuClick = null;
        statusEl.innerHTML = "Dreptunghi desenat! Click pentru a incepe un nou dreptunghi.";
        statusEl.className = "canvas-status";
    }
}

function stergeCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    primuClick = null;

    deseneazaFundal();
    deseneazaMasinaInitiala();
    deseneazaTextInitial();

    var statusEl = document.getElementById("canvas-status");
    statusEl.innerHTML = "Canvas resetat. Click pentru a plasa primul colt al dreptunghiului.";
    statusEl.className = "canvas-status";
}


function getPozitie() {
    var input = document.getElementById("tabel-pozitie");
    var pozitie = parseInt(input.value, 10);

    if (isNaN(pozitie) || pozitie < 0) {
        afiseazaMesajTabel("Introduceți o poziție validă (număr întreg ≥ 0).", "eroare");
        return null;
    }
    return pozitie;
}

function afiseazaMesajTabel(text, tip) {
    var el = document.getElementById("tabel-mesaj");
    el.textContent = text;
    el.className = "tabel-mesaj tabel-mesaj--" + tip;
}

function insereazaLinie() {
    var pozitie = getPozitie();
    if (pozitie === null) return;

    var tabel = document.getElementById("tabelMasini");
    var culoare = document.getElementById("tabel-culoare").value;

    var nrColoane = tabel.rows[0].cells.length;

    var liniaNouă = document.createElement("tr");

    for (var i = 0; i < nrColoane; i++) {
        var celula = document.createElement("td");
        celula.style.backgroundColor = culoare;
        celula.innerHTML = "&nbsp;";
        liniaNouă.appendChild(celula);
    }

    var nrLinii = tabel.rows.length;
    var referinta = tabel.rows[pozitie];

    if (pozitie >= nrLinii || !referinta) {
        tabel.rows[nrLinii - 1].parentNode.appendChild(liniaNouă);
        afiseazaMesajTabel(
            "Linie inserată la sfârșitul tabelului (poziție " + nrLinii + ").",
            "succes"
        );
    } else {
        referinta.parentNode.insertBefore(liniaNouă, referinta);
        afiseazaMesajTabel(
            "Linie nouă inserată la poziția " + pozitie + ".",
            "succes"
        );
    }
}

function insereazaColoana() {
    var pozitie = getPozitie();
    if (pozitie === null) return;

    var tabel = document.getElementById("tabelMasini");
    var culoare = document.getElementById("tabel-culoare").value;

    var linii = tabel.rows;
    var nrColoane = linii[0].cells.length;

    for (var i = 0; i < linii.length; i++) {
        var linie = linii[i];

        var celula;
        if (i === 0) {
            celula = document.createElement("th");
        } else {
            celula = document.createElement("td");
        }

        celula.style.backgroundColor = culoare;
        celula.innerHTML = "&nbsp;";

        if (pozitie >= linie.cells.length) {
            linie.appendChild(celula);
        } else {
            linie.insertBefore(celula, linie.cells[pozitie]);
        }
    }

    if (pozitie >= nrColoane) {
        afiseazaMesajTabel(
            "Coloană inserată la sfârșitul tabelului (poziția " + nrColoane + ").",
            "succes"
        );
    } else {
        afiseazaMesajTabel(
            "Coloană nouă inserată la poziția " + pozitie + ".",
            "succes"
        );
    }
}