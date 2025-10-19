function konfirmasi() {
  let yakin = confirm("apakah anda yakin pindah halaman");
  if (yakin){
    document.writeln("ini halaman baru");
  }
  else {
    document.writeIn("ini halaman yang sama");
  }
}