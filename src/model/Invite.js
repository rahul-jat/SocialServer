import mongoose from "mongoose";
import { INVITE_ACTIONS_STATUS_MAP } from "../utils/constants.js";

const inviteSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: mongoose.Schema.Types.String,
      required: true,
      enum: {
        values: Object.values(INVITE_ACTIONS_STATUS_MAP),
        message: "{VALUE} is not a supported invite status",
      },
      default: Object.values(INVITE_ACTIONS_STATUS_MAP)[0],
    },
  },
  {
    timestamps: true,
  },
);

inviteSchema.index({ senderId: 1, receiverId: 1 });

inviteSchema.pre("save", function () {
  if (this.senderId.equals(this.receiverId)) {
    throw new Error("can not invite self");
  }
});

const Invite = mongoose.model("Invite", inviteSchema);
export default Invite;
