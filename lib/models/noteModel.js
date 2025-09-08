const { default: mongoose } = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    email: {
      type: String
    }
  },
  { timestamps: true }
);

const noteModel = mongoose.models.note || mongoose.model("note", noteSchema);

export default noteModel;
