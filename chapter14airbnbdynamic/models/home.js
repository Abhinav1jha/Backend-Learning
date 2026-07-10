// Core Modules
const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/pathUtil");

module.exports = class Home {
  constructor(housename, price, location, rating, photourl) {
    this.housename = housename;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photourl = photourl;
  }
  //save me humne fetch all ko call kiya and usme ek func as an argument pass kiya and fetch all me jo call back function h wo tb call hoga jb koi error na aaye file read krne me.ye esliye kiya kuyki read ek async function and usme time lg skta h.aur pehle hum registeredhomes me purane wale sbhi homes ko store krenge phir es nye wale ko push krenge nhi toh wo purane walon ko hta deta
  save() {
    this.id = Math.random().toString();
    Home.fetchAll((registeredHomes) => {
      registeredHomes.push(this);
      const homeDataPath = path.join(rootDir, "data", "homes.json");
      fs.writeFile(homeDataPath, JSON.stringify(registeredHomes), (error) => {
        console.log("File Writing Concluded", error);
      });
    });
  }

  static fetchAll(callback) {
    const homeDataPath = path.join(rootDir, "data", "homes.json");
    fs.readFile(homeDataPath, (err, data) => {
      callback(!err ? JSON.parse(data) : []);
    });
  }

  static findById(homeId, callback) {
    this.fetchAll(homes => {
      const homeFound = homes.find(home => home.Id === homeId);
      callback(homeFound);
    })
  }
};
