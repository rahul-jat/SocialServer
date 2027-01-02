import mongoose from "mongoose";

const inviteSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    status: {
      type: mongoose.Schema.Types.String,
      required: true,
      enum: {
        values: ["pending", "ignored", "accepted", "rejected"],
        message: "{VALUE} is not a valid invite status",
      },
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

inviteSchema.index({ senderId: 1, receiverId: 1 });

inviteSchema.pre("save", (next) => {
  if (this.senderId.equals(this.receiverId)) {
    throw new Error("can not invite self");
  }
  next();
});

const Invite = mongoose.model("Invite", inviteSchema);
export default Invite;
