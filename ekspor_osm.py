import json
import osmnx as ox
ox.settings.log_console = True
ox.settings.timeout = 180

# Area radius 3 km dari pusat Bandung. Naikkan RADIUS_M (misal 5000 atau 8000)
# kalau jumlah simpul kurang dari yang dibutuhkan untuk benchmark.
PUSAT = (-6.9175, 107.6191)   # (lintang, bujur)
RADIUS_M = 1500

G = ox.graph_from_point(PUSAT, dist=RADIUS_M, network_type="drive")

ids = list(G.nodes)
idx = {n: i for i, n in enumerate(ids)}
nodes = [[G.nodes[n]["x"], G.nodes[n]["y"]] for n in ids]

edges = sorted({(min(idx[u], idx[v]), max(idx[u], idx[v]))
                for u, v, _ in G.edges(keys=True) if u != v})


with open("bandung.json", "w") as f:
    json.dump({"nodes": nodes, "edges": [list(e) for e in edges]}, f)

print(len(nodes), "simpul,", len(edges), "ruas -> bandung.json")