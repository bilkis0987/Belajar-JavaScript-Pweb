function laptop(merk,prosesor,ram) {
      this.merk = merk;
      this.prosesor = prosesor;
      this.ram = ram ;
      this.info = function() {
         return "Merk : " + this.merk + ", Prosesor : " + this.prosesor + ", RAM : " + this.ram;
      }
}

var axioo = new laptop("Axioo", "Intel Core i5", "8GB");
var lenovo = new laptop("lenovo", "amd ryzen 5", "16GB");


console.log(axioo.info());
console.log(lenovo.info());