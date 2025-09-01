import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 100,
    },
    done: { type: Boolean, default: false },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Todo", TodoSchema);
