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
    const db=getdb();
    return db.collection("homes").insertOne(this).then((result)=>{
      console.log(result);
    })
  }

  static fetchAll(callback) {
    const db=getdb();
    return db.collection("homes").find().toArray().then((homes)=>{
      console.log(homes);
      return homes;
    }).catch((err)=>{
      console.log(err);
    });
  }

  static findById(homeId, callback) {
  }
};
