// ======================================
// Class Guitar
// ======================================
class Guitar {
  constructor(serialNumber, price, builder, model, type, backWood, topWood) {
    this.serialNumber = serialNumber;
    this.price = price;
    this.builder = builder;
    this.model = model;
    this.type = type;
    this.backWood = backWood;
    this.topWood = topWood;
  }

  getSerialNumber() { return this.serialNumber; }
  getPrice() { return this.price; }
  setPrice(newPrice) { this.price = newPrice; }
  getBuilder() { return this.builder; }
  getModel() { return this.model; }
  getType() { return this.type; }
  getBackWood() { return this.backWood; }
  getTopWood() { return this.topWood; }
}


// ======================================
// Class Inventory
// ======================================
class Inventory {
  constructor() {
    this.guitars = [];
  }

  addGuitar(serialNumber, price, builder, model, type, backWood, topWood) {
    const guitar = new Guitar(serialNumber, price, builder, model, type, backWood, topWood);
    this.guitars.push(guitar);
  }

  getGuitar(serialNumber) {
    for (let guitar of this.guitars) {
      if (guitar.getSerialNumber() === serialNumber) {
        return guitar;
      }
    }
    return null;
  }

  // Versi pencarian satu hasil (match pertama)
  search(searchGuitar) {
    for (let guitar of this.guitars) {
      const builder = searchGuitar.getBuilder();
      if (builder && builder !== guitar.getBuilder()) continue;

      const model = searchGuitar.getModel();
      if (model && model.toLowerCase() !== guitar.getModel().toLowerCase()) continue;

      const type = searchGuitar.getType();
      if (type && type !== guitar.getType()) continue;

      const backWood = searchGuitar.getBackWood();
      if (backWood && backWood !== guitar.getBackWood()) continue;

      const topWood = searchGuitar.getTopWood();
      if (topWood && topWood !== guitar.getTopWood()) continue;

      return guitar; // Ketemu
    }
    return null;
  }

  // Versi multiple match (balikin banyak hasil)
  searchAll(searchGuitar) {
    const matches = [];
    for (let guitar of this.guitars) {

      const builder = searchGuitar.getBuilder();
      if (builder && builder !== guitar.getBuilder()) continue;

      const model = searchGuitar.getModel();
      if (model && model.toLowerCase() !== guitar.getModel().toLowerCase()) continue;

      const type = searchGuitar.getType();
      if (type && type !== guitar.getType()) continue;

      const backWood = searchGuitar.getBackWood();
      if (backWood && backWood !== guitar.getBackWood()) continue;

      const topWood = searchGuitar.getTopWood();
      if (topWood && topWood !== guitar.getTopWood()) continue;

      matches.push(guitar);
    }
    return matches;
  }
}


// ======================================
// Contoh Penggunaan
// ======================================
const inventory = new Inventory();

// Tambah data gitar
inventory.addGuitar("A123", 1500, "Fender", "Stratocaster", "Electric", "Mahogany", "Maple");
inventory.addGuitar("B456", 2000, "Gibson", "Les Paul", "Electric", "Rosewood", "Spruce");
inventory.addGuitar("C789", 1200, "Yamaha", "FG800", "Acoustic", "Mahogany", "Spruce");

// Cari satu gitar cocok
const searchOne = new Guitar(null, null, "Fender", "Stratocaster", "Electric", "Mahogany", "Maple");
console.log("Satu gitar cocok:", inventory.search(searchOne));

// Cari banyak gitar cocok
const searchAll = new Guitar(null, null, "Electric", null, null, null, null);
console.log("Semua gitar electric:", inventory.searchAll(searchAll));
