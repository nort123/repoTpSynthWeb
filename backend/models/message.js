import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  participants: {
    type: [mongoose.Schema.Types.ObjectId],
    required: true,
    ref: "User",
  },

  content: [
    {
      senderPseudo: String,
      text: String,
      timeStamp: Date,
    },
  ],
});

const User = mongoose.model("Message", messageSchema);
export default User;
