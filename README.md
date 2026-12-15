# DFS Rekursif vs Iteratif: Pemetaan Jangkauan Jaringan Jalan

Program Tugas Besar Analisis Kompleksitas Algoritma yang membandingkan **Depth-First Search (DFS)** versi rekursif dan iteratif untuk menelusuri semua lokasi yang dapat dijangkau dari satu titik awal pada graf jaringan jalan Bandung dari data OpenStreetMap. Dibuat dengan HTML dan JavaScript (berjalan di browser).

## Fitur

* Pilih algoritma: **Iteratif** atau **Rekursif**
* Tentukan ukuran masukan V (jumlah simpul), untuk satu kali jalan maupun benchmark
* Peta area jangkauan dari titik awal (simpul oranye = terjangkau)
* Benchmark running time kedua algoritma + **tabel** perbandingan
* **Grafik** running time dan estimasi eksponen empiris (regresi log-log)
* Unggah data jaringan jalan OpenStreetMap (`bandung.json`)
* Pilihan jenis graf: jaringan jalan OSM / grid sintetis / jalur lurus (kasus terburuk) / bintang (kasus terbaik)

## Struktur Data


* Graf disimpan sebagai **adjacency list** (`adj[u]` = daftar tetangga simpul `u`), cocok karena jaringan jalan jarang (E ≈ 1,35 × V).
* Simpul = persimpangan, sisi = ruas jalan (dua arah).
* Algoritma utama:
  * `dfsRekursif` → memanggil dirinya sendiri untuk tiap tetangga yang belum dikunjungi
  * `dfsIteratif` → stack buatan sendiri + penunjuk per simpul (`ptr`), tanpa rekursi
* Kedua versi mengunjungi simpul dengan urutan yang sama.

## Kompleksitas

```
Waktu  : Θ(V + E)   (rekursif dan iteratif)
Ruang  : O(V)
```

Versi rekursif dibatasi ukuran *call stack* mesin, sehingga bisa mengalami *stack overflow* pada jalur yang sangat dalam. Versi iteratif hanya dibatasi memori.


## Cara Menjalankan

Aplikasi tidak perlu instalasi. Buka `index.html` di browser (Chrome atau Edge).

Untuk memakai data OpenStreetMap (butuh Python 3.9+ dan internet):

```
python -m pip install osmnx
python ekspor_osm.py        # menghasilkan bandung.json
```

Lalu buka `index.html` dan unggah `bandung.json` pada kotak "Data jaringan jalan". File yang diunggah hilang jika halaman di-refresh, jadi unggah ulang setelah refresh.

## Contoh Alur

1. Jalankan `ekspor_osm.py` → muncul `bandung.json`

2. Buka `index.html` → unggah `bandung.json`
3. Bagian 2: pilih algoritma + isi V → **Jalankan DFS** (lihat peta jangkauan)
4. Bagian 3: isi daftar ukuran V (misal `1,10,100,500,1000,1126`) → **Mulai benchmark**
5. Baca tabel, grafik, dan eksponen empiris untuk membandingkan keduanya

## Hasil Singkat

* Pada data OSM Bandung (1.126 simpul, 1.517 ruas) dan graf sintetis sampai V = 10.000, waktu kedua algoritma tumbuh linear terhadap V + E (eksponen empiris 0,86 – 1,09), sesuai Θ(V + E).
* Rekursif sekitar 1,2 – 1,5 kali lebih cepat pada pengujian ini.
* Rekursif mengalami *stack overflow* pada V = 10.000 untuk jalur lurus dan grid, sedangkan iteratif tidak.
* Angka waktu dan batas overflow bergantung pada komputer dan browser.

## Penulis

* Nikita Hyden Auralia Marimbun (103012430048) / nhyden (hydenauralia@gmail.com)

Data peta: © OpenStreetMap contributors ([ODbL](https://www.openstreetmap.org/copyright)).
