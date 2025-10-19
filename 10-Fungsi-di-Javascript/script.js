let dataBarang = [
   "Buku",
   "Pensil",
   "Penghapus",
];

function tampilkanBarang() {
   var listBarang = document.getElementById("listBarang");
   // Kosongkan isi list terlebih dahulu
   listBarang.innerHTML = "";

   // cetak semua barang
   for(let i = 0; i < dataBarang.length; i++) {
      var edit = "<a href='#' onclick='editBarang("+i+")'>Edit</a>";
      var hapus = "<a href='#' onclick='hapusBarang("+i+")'>Hapus</a>";
      listBarang.innerHTML += "<li>" + dataBarang[i] + "[" + edit + " / " + hapus + "]</li>";
   }
}

function tambahBarang() {
   var input = document.querySelector("input[name=barang]");
   dataBarang.push(input.value);
   tampilkanBarang();
}

function editBarang(id) {
   var newBarang = prompt("masukkan nama baru", dataBarang[id]);
   dataBarang[id] = newBarang;
   tampilkanBarang();
}

function hapusBarang(id) {
   dataBarang.splice(id, 1);
   tampilkanBarang();
}
tampilkanBarang();