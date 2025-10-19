function input() {
   let nama = prompt("siapa nama anda ?")

  if (nama) {
    document.writeln("<h1> hallo ",nama )
  }
  else {
    document.writeln("anda kembali ke halaman yang saya")
  }
}