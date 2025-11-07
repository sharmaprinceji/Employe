import mongoose from "mongoose";

const employeSchema = new mongoose.Schema({
  firstName: {
    type: String,
    default: ""
  },
  lastName: {
    type: String,
    default: ""
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  doj:{
    type: Date,
    default: Date.now
  },
  employeId: {
    type: String,
    required: true,
    unique: true
  },
  department: {
    type: String,
    default: ""
  }
});

const Employe = mongoose.model("Employe", employeSchema);
export default Employe;
