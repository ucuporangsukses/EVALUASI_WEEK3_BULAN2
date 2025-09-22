// Tiap step jadi fungsi Promise
function login() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Login"), 1000);
  });
}

function ambilData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Ambil Data"), 1000);
  });
}

function tampilkanData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Tampilkan Data"), 1000);
  });
}

function simpanLog() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Simpan Log"), 1000);
  });
}

// Jalankan berurutan
console.log("Mulai proses");

login()
  .then((pesan) => {
    console.log(pesan);
    return ambilData();
  })
  .then((pesan) => {
    console.log(pesan);
    return tampilkanData();
  })
  .then((pesan) => {
    console.log(pesan);
    return simpanLog();
  })
  .then((pesan) => {
    console.log(pesan);
  })
  .catch((err) => console.error("Error:", err));