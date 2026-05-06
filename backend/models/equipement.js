import mongoose from "mongoose";

const equipSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  available: {
    type: Boolean,
    required: true,
  },
  hourlyRate: {
    type: Number,
    required: true,
  },
});

const Equipment = mongoose.model("Equipment", equipSchema);
export default Equipment;
