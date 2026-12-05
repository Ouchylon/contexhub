"""Relève Shopify -> os/data.json (bloc « shopify »).

Lit les commandes de la boutique (lecture seule) et n'écrit que des totaux :
- par jour : montant encaissé (avant taxes et avec taxes) et nombre de commandes;
- par formation (produit) : nombre d'inscriptions payées.
Aucune donnée client (nom, courriel, adresse) n'est écrite.
Le jeton vient du secret GitHub SHOPIFY_TOKEN; sans jeton, le script s'arrête sans rien changer.
"""
import json, os, sys, urllib.parse, re, time, datetime as dt, urllib.request, urllib.error
from zoneinfo import ZoneInfo

def _jeton():
    t = os.environ.get("SHOPIFY_TOKEN")
    if t: return t
    cid, sec = os.environ.get("SHOPIFY_CLIENT_ID"), os.environ.get("SHOPIFY_CLIENT_SECRET")
    if not (cid and sec): return None
    shop = os.environ.get("SHOPIFY_SHOP") or "groupe-contech.myshopify.com"
    if not shop.endswith(".myshopify.com"): shop += ".myshopify.com"
    body = urllib.parse.urlencode({"grant_type": "client_credentials", "client_id": cid, "client_secret": sec}).encode()
    req = urllib.request.Request(f"https://{shop}/admin/oauth/access_token", data=body, headers={"Content-Type": "application/x-www-form-urlencoded"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())["access_token"]
TOKEN = _jeton()
if not TOKEN:
    print("SHOPIFY_TOKEN absent : relevé Shopify sauté.")
    sys.exit(0)
SHOP = os.environ.get("SHOPIFY_SHOP") or "groupe-contech.myshopify.com"
if not SHOP.endswith(".myshopify.com"): SHOP += ".myshopify.com"
VER = os.environ.get("SHOPIFY_API_VERSION") or "2026-07"
DEPUIS = os.environ.get("SHOPIFY_DEPUIS") or "2026-01-01"
TZ = ZoneInfo("America/Toronto")
DATA = os.path.join(os.path.dirname(__file__), "..", "os", "data.json")
PAYE = {"paid", "partially_refunded", "partially_paid"}


def get(url):
    req = urllib.request.Request(url, headers={"X-Shopify-Access-Token": TOKEN, "Accept": "application/json"})
    for essai in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.loads(r.read().decode()), r.headers.get("Link") or ""
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and essai < 4:
                time.sleep(3 * (essai + 1)); continue
            sys.exit(f"Shopify {e.code} : {e.read()[:300]!r}")
        except (urllib.error.URLError, ConnectionError, TimeoutError) as e:
            if essai == 4:
                raise
            time.sleep(3 * (essai + 1))


champs = "id,processed_at,created_at,cancelled_at,financial_status,current_subtotal_price,current_total_price,line_items,test"
url = (f"https://{SHOP}/admin/api/{VER}/orders.json?status=any&limit=250"
       f"&created_at_min={DEPUIS}T00:00:00-05:00&fields={champs}")
commandes = []
while url:
    page, link = get(url)
    commandes += page.get("orders", [])
    m = re.search(r'<([^>]+)>;\s*rel="next"', link)
    url = m.group(1) if m else None
print(len(commandes), "commandes lues")

jours, produits, par_jour = {}, {}, {}
for c in commandes:
    if c.get("test") or c.get("cancelled_at") or c.get("financial_status") not in PAYE:
        continue
    quand = dt.datetime.fromisoformat((c.get("processed_at") or c["created_at"]).replace("Z", "+00:00")).astimezone(TZ)
    j = jours.setdefault(quand.date().isoformat(), {"ht": 0.0, "ttc": 0.0, "commandes": 0})
    j["ht"] += float(c.get("current_subtotal_price") or 0)
    j["ttc"] += float(c.get("current_total_price") or 0)
    j["commandes"] += 1
    for li in c.get("line_items") or []:
        q = li.get("current_quantity", li.get("quantity")) or 0
        if q <= 0:
            continue
        t = (li.get("title") or "").strip()
        p = produits.setdefault(str(li.get("product_id") or t), {"titre": t, "inscriptions": 0})
        p["inscriptions"] += q
        # Montant avant taxes de la ligne : prix x quantité restante, rabais au prorata
        try:
            q0 = li.get("quantity") or q
            rab = sum(float(d.get("amount") or 0) for d in (li.get("discount_allocations") or []))
            ht = float(li.get("price") or 0) * q - rab * (q / q0 if q0 else 1)
        except (TypeError, ValueError):
            ht = 0.0
        pj = par_jour.setdefault(str(li.get("product_id") or t), {"titre": t, "id": li.get("product_id"), "jours": {}})
        d_ = pj["jours"].setdefault(quand.date().isoformat(), [0, 0.0])
        d_[0] += q; d_[1] += ht

# Fiches produits actives : image, lien et places restantes (si l'accès « produits » est permis)
fiches = {}
try:
    url = f"https://{SHOP}/admin/api/{VER}/products.json?status=active&limit=250&fields=id,title,handle,image,variants"
    while url:
        page, link = get(url)
        for pr in page.get("products", []):
            img = (pr.get("image") or {}).get("src") or ""
            var = pr.get("variants") or []
            rest = sum(int(v.get("inventory_quantity") or 0) for v in var if v.get("inventory_management"))
            suivi = any(v.get("inventory_management") for v in var)
            fiches[str(pr["id"])] = {"titre": pr.get("title") or "", "handle": pr.get("handle") or "",
                                     "image": img, "restant": rest if suivi else None,
                                     "prix": float((var[0].get("price") if var else 0) or 0)}
        m = re.search(r'<([^>]+)>;\s*rel="next"', link)
        url = m.group(1) if m else None
    print(len(fiches), "fiches actives lues")
except BaseException as e:  # accès refusé ou erreur réseau : on garde le reste du relevé
    print("Fiches produits non lues :", e)
    fiches = {}

catalogue = []
for k in set(par_jour) | set(fiches):
    pj, fi = par_jour.get(k, {}), fiches.get(k)
    titre = (fi or {}).get("titre") or pj.get("titre") or ""
    m = re.match(r"(\d{4}-\d{2}-\d{2})\*+(.*)", titre)
    if not m:
        continue  # pas une formation datée (carte-cadeau, etc.)
    catalogue.append({
        "id": k, "date": m.group(1), "titre": m.group(2).strip(), "actif": bool(fi),
        "handle": (fi or {}).get("handle", ""), "image": (fi or {}).get("image", ""),
        "restant": (fi or {}).get("restant"), "prix": (fi or {}).get("prix"),
        "jours": {d: [v[0], round(v[1], 2)] for d, v in sorted(pj.get("jours", {}).items())},
    })
catalogue.sort(key=lambda c: c["date"])

now = dt.datetime.now(TZ)
bloc = {
    "releve": now.isoformat(timespec="minutes"),
    "source": "Shopify (API, lecture seule)",
    "note": "Commandes payées, annulations et remboursements déduits. HT = avant taxes.",
    "jours": [{"date": d, "ht": round(v["ht"], 2), "ttc": round(v["ttc"], 2), "commandes": v["commandes"]}
              for d, v in sorted(jours.items())],
    "produits": sorted(produits.values(), key=lambda p: -p["inscriptions"]),
    "catalogue": catalogue,
    "fiches_lues": bool(fiches),
}
with open(DATA, encoding="utf-8") as f:
    data = json.load(f)
data["shopify"] = bloc
data.setdefault("fraicheur", {})
data["fraicheur"]["ventes"] = {"mode": "auto", "src": "shopify", "source": "Shopify (API) + Coûts et revenus 2026 (SharePoint)"}
with open(DATA, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
print(f"{len(bloc['jours'])} jours, {len(bloc['produits'])} produits écrits.")
