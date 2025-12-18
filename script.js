
const layar = document.getElementById("layar")
const persen = document.getElementById("persen")
const reset = document.getElementById("reset")
const hapus = document.getElementById("hapus")
const kurang = document.getElementById("kurang")
const bagi = document.getElementById("bagi")
const kali = document.getElementById("kali")
const tambah = document.getElementById("tambah")
const samadengan = document.getElementById("samadengan")

const satu = document.getElementById("satu")
const dua = document.getElementById("dua")
const tiga = document.getElementById("tiga")
const empat = document.getElementById("empat")
const lima = document.getElementById("lima")
const enam = document.getElementById("enam")
const tujuh = document.getElementById("tujuh")
const delapan = document.getElementById("delapan")
const sembilan = document.getElementById("sembilan")
const nol = document.getElementById("nol")


function lakukanAksi(aksi){
    layar.textContent += aksi;
}

function lakukanTambah(operasi){
    let position = operasi.indexOf("+");
    const bil1 = operasi.slice(0,position);
    const bil2 = operasi.slice(position+1);
    let hasil;
    
    hasil = Number(bil1)+Number(bil2);
    layar.textContent = hasil;
}


persen.addEventListener("click", function() {
    lakukanAksi("%");
});
// akar.addEventListener("click", function() {
//     lakukanAksi("%");
// });
hapus.addEventListener("click", function() {
    layar.textContent = "0";
});
tambah.addEventListener("click", function() {
    lakukanAksi("+");
});
samadengan.addEventListener("click", function() {
    lakukanTambah(layar.textContent);
});
satu.addEventListener("click", function() {
    lakukanAksi("1");
});
dua.addEventListener("click", function() {
    lakukanAksi("2");
});
tiga.addEventListener("click", function() {
    lakukanAksi("3");
});
empat.addEventListener("click", function() {
    lakukanAksi("4");
});
lima.addEventListener("click", function() {
    lakukanAksi("5");
});
enam.addEventListener("click", function() {
    lakukanAksi("6");
});
tujuh.addEventListener("click", function() {
    lakukanAksi("7");
});
delapan.addEventListener("click", function() {
    lakukanAksi("8");
});
sembilan.addEventListener("click", function() {
    lakukanAksi("9");
});
nol.addEventListener("click", function() {
    lakukanAksi("0");
});
