// Struktur data  di js 
// struktur data adalah cara kita menyimpan dan mengatur data
// contoh : rak, buku, lemari, atau daftar antrian


// struktur data di js ada 2 yaitu :
// 1. Array
// 2. Object

// array 
// adalah struktur data yang menyimpan sekumpulan nilai dalam satu variabel
// contoh : daftar nama, daftar angka, atau daftar objek

// index array dimulai dari 0

var hewan = ["kucing", "anjing", "kelinci", "burung"];
let teman = ["andi", "budi", "caca", "dodi"];

teman.push("andi"); 
 console.log(teman);
//ini adalah cara menambahkan data array 
//ini adalah cara menghapus data array
teman.pop("budi"); 
console.log(teman);

// in adalah cara menghapus tanpa menggunakan lifo sesuai dengan urutan index dan jumlah data 
teman.splice(1,1); 
console.log(teman);
// cara membuat Array di js
// let namaarray = [data1, data2, data3, ..., dataN];
// console.log(teman);

// array filter digunakan untuk memfilter data apa saja yang ada di dalam array
let angka = [1,2,3,4,5,6,7,8,9];
genap = angka.filter((item) =>{
    return item % 2 === 0;
});
console.log(genap);
ganjil = angka.filter((item) =>{
    return item % 2 !== 0;
});
console.log(ganjil);

// metode include dalam js
console.log(jikaada);
let buah = ["jambu", "rambutan", "mangga", "pinang"];
var jikaada = buah.includes("jambu");
console.log(jikaada);
buah.push("manggis");
console.log(buah);
buah.pop(1, 2);
console.log(buah);

// cara ubah nama yang ada di dalam array
buah[3] = "kelapa"
console.log(buah);
// cara merubah nama yang ada didalam array
let komputer =["komputer", "mouse", "keyboard", "monitor"];
komputer[2] ="CPU";
console.log(komputer);
