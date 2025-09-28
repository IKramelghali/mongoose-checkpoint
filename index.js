const express = require("express")
const connectdata = require('./config/db.js')
const User = require("./models/person.js")
const app = express();
const { createAndSavePerson } = require("./controllers/personController.js");

require("dotenv").config()
//connectdb
connectdata()
app.use(express.json());
//routes
const personRoutes = require("./routes/personRoutes");
app.use("/api/persons", personRoutes);

app.get("/", (req, res) => {
    res.end("<h1>HELLO postman</h1>")
})


app.listen(5000, () => {
    console.log("server running")
})