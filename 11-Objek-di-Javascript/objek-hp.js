function hp(merk, procesor, ram, rom, kamera) {
  this.merk = merk;
  this.procesor = procesor;
  this.ram;
  this.rom;
  this.kamera;
  this.info = function () {
    return (
      "ini hp merk " +
      merk +
      " dengan procesor " +
      procesor +
      " ,Ram " +
      ram +
      "GB " +
      "dan ROM " +
      rom +
      "GB" +
      " dengan Camera " +
      kamera
    );
  };
}

let oppo = new hp("oppo", "snapdragon gen 2", "2", "16", "2 pixel");
let vivo = new hp("vivo", "helio G 99", "4", "64", "6 pixel");
let poco = new hp("poco", "snapdragon 8 ELITE", "16", "512", "200 pixel");
let samsung = new hp("samsung", "exynos  2500", "16", "512", "200 pixel");
let tecno = new hp("tecno", "mediatek 8600", "8", "256", "100 pixel");


console.log(oppo.info());
console.log(poco.info());
console.log(vivo.info());
console.log(samsung.info());
console.log(tecno.info());