import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  pseudo: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  admin: {
    type: Boolean,
    required: true,
  },
});

const User = mongoose.model("User", userSchema);
export default User;
