import socket
import os
import gzip
import json
import threading

DIRECTOR_CONTINUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'continut')
CALE_UTILIZATORI = os.path.join(DIRECTOR_CONTINUT, 'resurse', 'utilizatori.json')

lock_utilizatori = threading.Lock()

def get_content_type(cale_fisier):
    extensie = os.path.splitext(cale_fisier)[1].lower()
    tipuri = {
        '.html': 'text/html',
        '.css':  'text/css',
        '.js':   'application/js',
        '.png':  'text/png',
        '.jpg':  'text/jpeg',
        '.jpeg': 'text/jpeg',
        '.gif':  'text/gif',
        '.ico':  'image/x-icon',
        '.json': 'application/json',
        '.xml':  'application/xml',
    }
    return tipuri.get(extensie, 'text/plain')

def trimite_raspuns(clientsocket, linie_start, content_type, corp_bytes, comprima=True):
    if comprima:
        corp_bytes = gzip.compress(corp_bytes)
        encoding_header = 'Content-Encoding: gzip\r\n'
    else:
        encoding_header = ''

    headers = (
        'Content-Length: ' + str(len(corp_bytes)) + '\r\n' +
        'Content-Type: ' + content_type + '\r\n' +
        encoding_header +
        'Server: ServerWebLuxAuto/1.0\r\n'
    )

    raspuns_bytes = (linie_start + '\r\n' + headers + '\r\n').encode('utf-8') + corp_bytes
    clientsocket.sendall(raspuns_bytes)

def trateaza_post_utilizatori(corp_text):
    try:
        obiect_nou = json.loads(corp_text)
    except Exception as e:
        return 400, 'JSON invalid: ' + str(e)

    with lock_utilizatori:
        try:
            if os.path.isfile(CALE_UTILIZATORI):
                with open(CALE_UTILIZATORI, 'r', encoding='utf-8') as f:
                    continut = f.read().strip()
                lista = json.loads(continut) if continut else []
            else:
                lista = []
        except Exception:
            lista = []

        lista.append(obiect_nou)

        try:
            os.makedirs(os.path.dirname(CALE_UTILIZATORI), exist_ok=True)
            with open(CALE_UTILIZATORI, 'w', encoding='utf-8') as f:
                json.dump(lista, f, ensure_ascii=False, indent=2)
        except Exception as e:
            return 500, 'Nu s-a putut scrie fisierul: ' + str(e)

    return 200, 'OK'

def proceseaza_client(clientsocket, address):
    print('S-a conectat un client: ' + str(address))

    cerere = ''
    linie_de_start = ''

    # citeste pana avem headerele complete
    while '\r\n\r\n' not in cerere:
        data = clientsocket.recv(4096)
        if not data:
            break
        cerere += data.decode('utf-8', errors='ignore')

    pozitie_linie = cerere.find('\r\n')
    if pozitie_linie > -1:
        linie_de_start = cerere[0:pozitie_linie]
    print('Cerere: ' + linie_de_start)

    parti = linie_de_start.split(' ')
    metoda = parti[0] if len(parti) >= 1 else 'GET'
    resursa = parti[1] if len(parti) >= 2 else '/'

    # extrage headere si corp
    pozitie_corp = cerere.find('\r\n\r\n')
    headers_text = cerere[pozitie_linie + 2:pozitie_corp] if pozitie_corp > -1 else ''
    corp_text = cerere[pozitie_corp + 4:] if pozitie_corp > -1 else ''

    # daca lipseste corpul complet (Content-Length), il mai citim
    content_length = 0
    for linie in headers_text.split('\r\n'):
        if linie.lower().startswith('content-length:'):
            try:
                content_length = int(linie.split(':', 1)[1].strip())
            except Exception:
                content_length = 0
            break

    while len(corp_text.encode('utf-8')) < content_length:
        data = clientsocket.recv(4096)
        if not data:
            break
        corp_text += data.decode('utf-8', errors='ignore')

    # ruta speciala POST /api/utilizatori
    if metoda == 'POST' and resursa == '/api/utilizatori':
        cod, mesaj = trateaza_post_utilizatori(corp_text)
        if cod == 200:
            linie_start_raspuns = 'HTTP/1.1 200 OK'
        elif cod == 400:
            linie_start_raspuns = 'HTTP/1.1 400 Bad Request'
        else:
            linie_start_raspuns = 'HTTP/1.1 500 Internal Server Error'
        print('Raspuns: ' + linie_start_raspuns)
        trimite_raspuns(
            clientsocket,
            linie_start_raspuns,
            'application/json',
            json.dumps({'mesaj': mesaj}, ensure_ascii=False).encode('utf-8')
        )
        clientsocket.close()
        print('---')
        return

    if resursa == '/':
        resursa = '/index.html'

    cale_fisier = os.path.normpath(os.path.join(DIRECTOR_CONTINUT, resursa.lstrip('/')))
    print('Cale fisier: ' + cale_fisier)

    if os.path.isfile(cale_fisier):
        with open(cale_fisier, 'rb') as f:
            corp_bytes = f.read()
        content_type = get_content_type(cale_fisier)
        linie_start_raspuns = 'HTTP/1.1 200 OK'
        print('Raspuns: 200 OK')
    else:
        corp_bytes = ('404 Not Found - Resursa "' + resursa + '" nu a fost gasita.').encode('utf-8')
        content_type = 'text/plain'
        linie_start_raspuns = 'HTTP/1.1 404 Not Found'
        print('Raspuns: 404 Not Found')

    trimite_raspuns(clientsocket, linie_start_raspuns, content_type, corp_bytes)
    clientsocket.close()
    print('---')

serversocket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
serversocket.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
serversocket.bind(('', 5678))
serversocket.listen(5)

print('Serverul asculta pe portul 5678...')
print('Acceseaza: http://localhost:5678/index.html')

while True:
    (clientsocket, address) = serversocket.accept()
    t = threading.Thread(target=proceseaza_client, args=(clientsocket, address))
    t.start()
