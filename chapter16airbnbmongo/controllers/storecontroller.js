//esme home page pe kya kya dikhega wo sb request handle krega
const Home = require("../models/home");

exports.getIndex = (req, res, next) => {
  Home.fetchAll((registeredhomes) =>
    res.render("store/index", {
      registeredhomes: registeredhomes,
      pagetitle: "airbnb Home",
      currentpage: "index",
    })
  );
};

exports.getHomes = (req, res, next) => {
  Home.fetchAll((registeredhomes) =>
    res.render("store/home-list", {
      registeredhomes: registeredhomes,
      pagetitle: "Homes List",
      currentpage: "Home",
    })
  );
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pagetitle: "My Bookings",
    currentpage: "bookings",
  })
};

exports.getFavouriteList = (req, res, next) => {
  Home.fetchAll((registeredhomes) =>
    res.render("store/favourite-list", {
      registeredhomes: registeredhomes,
      pagetitle: "My Favourites",
      currentpage: "favourites",
    })
  );
}


exports.getHomedetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId, home => {
    if (!home) {
      console.log("Home not found");
      res.redirect("/homes");
    }
    else {
      console.log("home details found", home);
      res.render("store/home-detail", {
        home: home,
        pagetitle: "Home detail",
        currentpage: "home",
      });
    }
  })
}
