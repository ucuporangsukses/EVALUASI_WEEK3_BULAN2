// app.js
import { toJSON, toObject } from "./konversi.js";

const data = { nama: "Budi", umur: 25 };

// Object → JSON string
const jsonStr = toJSON(data);
console.log("JSON:", jsonStr);

// JSON → Object lagi
const objBaru = toObject(jsonStr);
console.log("Nama:", objBaru.nama);