// Core Module
const path = require('path');

// External Module
const express = require('express');

//Local Module
const storeRouter = require("./routes/storeRouter")
const hostRouter = require("./routes/hostRouter")
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/error");

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.urlencoded());
app.use(storeRouter);
app.use("/host", hostRouter);

app.use(express.static(path.join(rootDir, 'public')))

app.use(errorsController.pagenotfound);

const PORT = 3006;

const mongoconnect=require("./utils/database");
mongoconnect((client)=>{
  console.log(client);
  app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
})