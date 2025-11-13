import express from "express";
const app = express();
import bodyParser from "body-parser";
 import mongoose from "mongoose";

 import students from "./routes/students.js";

const port = 4000;
const db = 'mongodb://localhost:27017/students'
mongoose.connect(db);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));


app.use('/students', students);

app.get("/", (req, res) => {
  res.send("App is running");
});
app.listen(port, () => {
    console.log("port is running on ",port);
})


