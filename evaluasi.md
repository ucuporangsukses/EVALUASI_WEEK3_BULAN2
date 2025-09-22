1. callback: callback yaitu merespon suatu function
   promise: menjanjikan suatu function
2. Karena async/await bikin kode terlihat kayak sinkron, padahal tetep jalan secara asinkron di belakang layar. Jadi lebih rapih dan gampang dipahami dibanding .then().then().catch().

Contoh Promise chaining:












3. Dipake buat nangkap error biar program ga langsung berhenti / crash.
Biasanya dipake pas API gagal, data kosong, atau operasi beresiko.

4. JSON.stringify() = ubah objek JS string JSON
   JSON.parse() = ubah string JSON -> objek JS
   contoh







5. Karna di saat modularisasi memang import export sangat di butuhkan supaya kita tidak perlu ribet ribett lagi kalau ngecek file data ada yang eror