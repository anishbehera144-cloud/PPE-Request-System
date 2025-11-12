import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  employee_id: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "employee" }
});

export default mongoose.model("User", userSchema);
