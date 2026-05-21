class Produs {
    constructor(id, nume, cantitate) {
        this.id = id;
        this.nume = nume;
        this.cantitate = cantitate;
    }
}

class StocareProduse {
    adauga(produs) {
        return Promise.reject(new Error("adauga() nu este implementat"));
    }
    obtineToate() {
        return Promise.reject(new Error("obtineToate() nu este implementat"));
    }
    urmatorulId() {
        return this.obtineToate().then((lista) => {
            const max = lista.reduce((m, p) => (p.id > m ? p.id : m), 0);
            return max + 1;
        });
    }
}

class StocareLocalStorage extends StocareProduse {
    constructor() {
        super();
        this.cheie = "cumparaturi";
    }

    _citeste() {
        const brut = localStorage.getItem(this.cheie);
        return brut ? JSON.parse(brut) : [];
    }

    _scrie(lista) {
        localStorage.setItem(this.cheie, JSON.stringify(lista));
    }

    adauga(produs) {
        return new Promise((resolve) => {
            const lista = this._citeste();
            lista.push(produs);
            this._scrie(lista);
            resolve(produs);
        });
    }

    obtineToate() {
        return new Promise((resolve) => resolve(this._citeste()));
    }
}

class StocareIndexedDB extends StocareProduse {
    constructor() {
        super();
        this.numeBD = "cumparaturiDB";
        this.numeStore = "produse";
        this.db = null;
    }

    _deschide() {
        if (this.db) return Promise.resolve(this.db);
        return new Promise((resolve, reject) => {
            const cerere = indexedDB.open(this.numeBD, 1);
            cerere.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(this.numeStore)) {
                    db.createObjectStore(this.numeStore, { keyPath: "id" });
                }
            };
            cerere.onsuccess = (e) => {
                this.db = e.target.result;
                resolve(this.db);
            };
            cerere.onerror = (e) => reject(e.target.error);
        });
    }

    adauga(produs) {
        return this._deschide().then(
            (db) =>
                new Promise((resolve, reject) => {
                    const tx = db.transaction(this.numeStore, "readwrite");
                    const store = tx.objectStore(this.numeStore);
                    const cerere = store.add(produs);
                    cerere.onsuccess = () => resolve(produs);
                    cerere.onerror = (e) => reject(e.target.error);
                })
        );
    }

    obtineToate() {
        return this._deschide().then(
            (db) =>
                new Promise((resolve, reject) => {
                    const tx = db.transaction(this.numeStore, "readonly");
                    const store = tx.objectStore(this.numeStore);
                    const cerere = store.getAll();
                    cerere.onsuccess = () => resolve(cerere.result || []);
                    cerere.onerror = (e) => reject(e.target.error);
                })
        );
    }
}

let workerCumparaturi = null;

const getStocare = () => {
    const tip = document.getElementById("c-stocare").value;
    if (tip === "indexeddb") return new StocareIndexedDB();
    return new StocareLocalStorage();
};

function initCumparaturi() {
    if (workerCumparaturi) {
        workerCumparaturi.terminate();
    }
    workerCumparaturi = new Worker("js/worker.js");

    workerCumparaturi.onmessage = (ev) => {
        adaugaLinieTabel(ev.data);
    };

    workerCumparaturi.onerror = (err) => {
        console.error("[cumparaturi.js] Eroare în worker:", err.message);
    };

    document.getElementById("c-adauga").onclick = onAdauga;

    document.getElementById("c-stocare").onchange = () => reincarcaLista();

    reincarcaLista();
}

const onAdauga = () => {
    const numeEl = document.getElementById("c-nume");
    const cantEl = document.getElementById("c-cantitate");

    const nume = numeEl.value.trim();
    const cantitate = cantEl.value.trim();

    if (!nume || !cantitate) {
        alert("Introduceți numele și cantitatea produsului.");
        return;
    }

    const stocare = getStocare();

    stocare
        .urmatorulId()
        .then((id) => {
            const produs = new Produs(id, nume, cantitate);
            return stocare.adauga(produs);
        })
        .then((produs) => {
            workerCumparaturi.postMessage(produs);
            numeEl.value = "";
            cantEl.value = "";
            numeEl.focus();
        })
        .catch((err) => {
            console.error("[cumparaturi.js] Eroare la adăugare:", err);
        });
};

const reincarcaLista = () => {
    const tbody = document.getElementById("c-lista");
    tbody.innerHTML = "";
    getStocare()
        .obtineToate()
        .then((lista) => {
            lista.sort((a, b) => a.id - b.id);
            lista.forEach((p) => adaugaLinieTabel(p));
        })
        .catch((err) => console.error("[cumparaturi.js] Eroare la citire:", err));
};

const adaugaLinieTabel = (produs) => {
    const tbody = document.getElementById("c-lista");
    const tr = document.createElement("tr");

    const tdNr = document.createElement("td");
    tdNr.textContent = produs.id;

    const tdNume = document.createElement("td");
    tdNume.textContent = produs.nume;

    const tdCant = document.createElement("td");
    tdCant.textContent = produs.cantitate;

    tr.appendChild(tdNr);
    tr.appendChild(tdNume);
    tr.appendChild(tdCant);
    tbody.appendChild(tr);
};
