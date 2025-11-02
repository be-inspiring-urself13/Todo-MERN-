const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true })) //middleware

//Database connected.
mongoose.connect("mongodb://127.0.0.1:27017/todo").then(() => console.log("Databases Connected"))
    .catch(() => console.log("Databases Disconnected"))

//Connect database with collections so create model {schema}
const hobbies = mongoose.model("hobbies", { name: String }, "hob")

app.get("/fruitlist", function (req, res) {
    hobbies.find().then(function (retdata) {
        console.log(retdata)
        res.send(retdata)
    })
})

app.post("/addfruit", function(req, res){

    var newFruit = req.body.newFruit;
    console.log(req.body.newFruit)

    const newfruits = new hobbies(
        {
            name:newFruit
        }
    )
    
    newfruits.save().then(()=> console.log("saved"))

})

// DELETE fruit by ID
app.delete("/deletefruit/:id", async (req, res) => {
  try {
    const id = req.params.id; // get id from URL
    await hobbies.findByIdAndDelete(id);
    console.log("Deleted:", id);

    // send updated list after delete
    const allFruits = await hobbies.find();
    res.json(allFruits);
  } catch (err) {
    console.error("Error deleting:", err);
    res.status(500).send("Error deleting fruit");
  }
});


app.listen(5000, () => {
    console.log("Server started...")
})