import mongoose from "mongoose";

const Schema = mongoose.Schema;

const StudentSchema = new Schema({
  Name: String,
  RollNo: Number,
  Dept: String,
  Age: Number
});

export default mongoose.model("Student", StudentSchema);
