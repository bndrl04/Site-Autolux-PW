self.onmessage = (ev) => {
    const produs = ev.data;
    console.log("[worker.js] Produs primit:", produs);
    self.postMessage(produs);
};
