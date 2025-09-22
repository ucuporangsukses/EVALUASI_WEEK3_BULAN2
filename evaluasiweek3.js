// const barang = [
//   { nama: "Buku", harga: 10000 },
//   { nama: "Pensil", harga: 3000 },
//   { nama: "Penghapus", harga: 2000 }
// ];

// // Ubah array objek menjadi JSON string
// const jsonString = JSON.stringify(barang);

// console.log(jsonString);


// //soal no 2

// function hitungLuas(panjang, lebar, callback) {
//   const luas = panjang * lebar;
//   callback(luas); // panggil callback dengan hasil
// }

// // Panggil fungsi dengan callback
// hitungLuas(5, 3, function(hasil) {
//   console.log("Luas persegi panjang:", hasil);
// });


// //soal no3

// function getUsers() {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then(res => res.json()) // ubah response jadi JSON
//     .then(data => {
//       console.log("Data Users:", data);
//     })
//     .catch(err => {
//       console.error("Terjadi error:", err);
//     });
// }

// getUsers();

// //soal no 4

// // Punya data dalam bentuk JSON string

// const jsonString1 = `{"nama":Andi,umur:20}`;

// // Ubah JSON string → objek JS pake JSON.parse()
// const obj = JSON.parse(jsonString);

// // Akses property dari objek
// console.log("Nama:", obj.nama); 
// console.log("Umur:", obj.umur);

// //  no5
// function sayHello(callback) {
//   setTimeout(() => {
//     callback("Halo bre, selamat datang!");
//   }, 2000); // delay 2 detik
// }

// // Panggil fungsi dengan callback
// sayHello(function(pesan) {
//   console.log(pesan);
// });


// soal no 7

function ambilData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data Berhasil Diambil");
    }, 3000); // delay 3 detik
  });
}

// Panggil fungsi
ambilData()
  .then((pesan) => {
    console.log(pesan);
  })
  .catch((err) => {
    console.error("Error:", err);
  });


// soal 8

function prosesLogin() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Login User");
    }, 1000);
  });
}

prosesLogin()
  .then((hasil1) => {
    console.log(hasil1);
    return "Ambil Data"; // lanjut step 2
  })
  .then((hasil2) => {
    console.log(hasil2);
    return "Tampilkan Dashboard"; // lanjut step 3
  })
  .then((hasil3) => {
    console.log(hasil3);
  })
  .catch((err) => {
    console.error("Terjadi error:", err);
  });


  // no 10

function bagi(a, b) {
  try {
    if (b === 0) {
      throw new Error("Tidak bisa dibagi sama nilai nol");
    }
    const hasil = a / b;
    console.log("Hasil:", hasil);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

// Contoh pemanggilan
bagi(10, 2); // Output: Hasil: 5
bagi(7, 0);  // Output: Error: Tidak bisa membagi dengan nol

// no 12

// fungsi ambilUser
async function ambilUser(id) {
  try {
    // 1. Fetch data dari API
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    
    // 2. Cek kalau response error
    if (!res.ok) {
      throw new Error("Gagal mengambil data user");
    }

    // 3. Ubah ke JSON
    const data = await res.json();

    // 4. Tampilkan hasil
    console.log("Data User:", data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

// Contoh pemanggilan
ambilUser(1); // ambil user dengan ID = 1


// soal 13

const angka = [1, 2, 3, 4, 5];

// pake map + callback anonim
const kuadrat = angka.map((num) => num * num);

console.log("Array awal:", angka);
console.log("Array kuadrat:", kuadrat);


// soal 14

async function ambilPosts() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) {
      throw new Error("Gagal ambil data");
    }

    let data = await res.json();
    console.log(data);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

ambilPosts();


// no 15

let jsonString = '{"nama":"Budi","status":"inactive"}';

let obj = JSON.parse(jsonString);

obj.status = "active";

let newJson = JSON.stringify(obj);

console.log("Sebelum :", jsonString);
console.log("Sesudah :", newJson);


//no 16

function getProduk(stok) {
  return new Promise((resolve, reject) => {
    if (stok > 0) {
      resolve("Produk Tersedia");
    } else {
      reject("Produk Habis");
    }
  });
}

// contoh pemanggilan
getProduk(5)
  .then((pesan) => console.log(pesan))
  .catch((err) => console.log(err));

getProduk(0)
  .then((pesan) => console.log(pesan))
  .catch((err) => console.log(err));






// no 18
// Fungsi step dengan jeda 1 detik
function connectDB() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Connect Database");
    }, 1000);
  });
}

function ambilDataProduk() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Ambil Data Produk");
    }, 1000);
  });
}

function tampilkanData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Tampilkan Data");
    }, 1000);
  });
}

// Jalankan chaining
connectDB()
  .then((pesan1) => {
    console.log(pesan1);
    return ambilDataProduk();
  })
  .then((pesan2) => {
    console.log(pesan2);
    return tampilkanData();
  })
  .then((pesan3) => {
    console.log(pesan3);
  })
  .catch((err) => {
    console.error("Terjadi error:", err);
  });

// no 21
// Fungsi async
async function ambilKomentarGmail() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/comments");
    const data = await res.json();

    const gmailComments = data.filter((c) => c.email.includes("@gmail.com"));

    console.log("Komentar dengan email @gmail.com:");
    console.log(gmailComments);
  } catch (err) {
    console.error("Terjadi error:", err.message);
  }
}

ambilKomentarGmail();

// no 22

// Fungsi async
async function ambilKomentarGmail() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/comments");
    const data = await res.json();

    const gmailComments = data.filter((c) => c.email.includes("@gmail.com"));

    console.log("Komentar dengan email @gmail.com:");
    console.log(gmailComments);
  } catch (err) {
    console.error("Terjadi error:", err.message);
  }
}

ambilKomentarGmail();

