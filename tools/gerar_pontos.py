import csv, json, os, sys, time, urllib.parse, urllib.request

BASE = "static/data"
TODOS = "--todos" in sys.argv
rows = list(csv.reader(open(f"{BASE}/respostas.csv", encoding="utf-8")))
header, dados = rows[0], rows[2:]

def valor(linha, chave):
    for i in reversed(range(len(header))):
        if header[i].lower().startswith(chave) and i < len(linha) and linha[i].strip():
            return linha[i].strip()
    return ""

cache_path = f"{BASE}/geocache.json"
cache = json.load(open(cache_path)) if os.path.exists(cache_path) else {}

def geo(cidade, uf):
    chave = f"{cidade}|{uf}".lower()
    if chave in cache:
        return cache[chave]
    q = urllib.parse.urlencode({"q": f"{cidade}, {uf}, Brasil", "format": "json", "limit": 1, "countrycodes": "br"})
    req = urllib.request.Request("https://nominatim.openstreetmap.org/search?" + q,
                                 headers={"User-Agent": "comunica-cultura-viva/1.0"})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=15))
        cache[chave] = [float(r[0]["lat"]), float(r[0]["lon"])] if r else None
    except Exception as e:
        print("Falha ao localizar", cidade, uf, e)
        return None
    time.sleep(1.1)
    return cache[chave]

pontos = []
for l in dados:
    if not TODOS and not valor(l, "autoriza"):
        continue
    nome, cidade, uf = valor(l, "nome do ponto"), valor(l, "cidade"), valor(l, "estado")
    pos = geo(cidade, uf) if cidade and uf else None
    if not nome or not pos:
        print("Ignorado:", nome or "(sem nome)", cidade, uf)
        continue
    pontos.append({"nome": nome, "tipo": valor(l, "tipo"), "cidade": cidade, "estado": uf.upper(),
                   "resumo": valor(l, "resumo"), "link": valor(l, "link"), "lat": pos[0], "lng": pos[1]})

json.dump(cache, open(cache_path, "w"), ensure_ascii=False, indent=1)
json.dump(pontos, open(f"{BASE}/pontos.json", "w"), ensure_ascii=False, indent=2)
print(len(pontos), "ponto(s) gravado(s) em", f"{BASE}/pontos.json")
