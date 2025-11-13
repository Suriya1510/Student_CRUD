import express from "express";
import Student from "../model/student.js";
const route = express.Router();

route.get("/", (req, res) => {
  Student.find()
    .then((students) => res.json(students))
    .catch((err) => res.send("error has occurred"));
});

route.get("/:id", (req, res) => {
  Student.findById(req.params.id)
    .then((student) => res.json(student))
    .catch((err) => res.send("error has occurred"));
});

route.post("/", (req, res) => {
  const newStudent = new Student(req.body);
  newStudent
    .save()
    .then((student) => res.json(student))
    .catch((err) => res.send("error has occurred"));
});

route.delete("/:id", function (req, res) {
  Student.findByIdAndRemove({ _id: req.params.id }, function (err, student) {
    if (err) {
      res.send("error");
    } else {
      console.log(student);
      res.send(student);
    }
  });
});

route.put("/:id", (req, res) => {
  Student.findOneAndUpdate(
    { _id: req.params.id },
    {
      $set: {
        Name: req.body.Name,
        RollNo: req.body.RollNo,
        Dept: req.body.Dept,
        Age: req.body.Age,
      },
    },
    { new: true },
    function (err, newStudent) {
      if (err) {
        res.send("error");
      } else {
        console.log(newStudent);
        res.send(newStudent);
      }
    }
  );
});

export default route;
