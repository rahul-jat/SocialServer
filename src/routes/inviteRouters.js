import express from "express";
import { userAuth } from "../middlewares/auth.js";
import User from "../model/User.js";
import Invite from "../model/Invite.js";

const inviteRouter = express.Router();

inviteRouter.post("/invite/:action/:userId", userAuth, (req, res) => {
  try {
    const senderId = req.user._id;
    const receiverId = req.params.userId;
    const action = req.params.action;

    // Check if api action is valid "send" || "pass".
    if (!["send", "pass"].includes(action)) {
      throw new Error(`${action} is not valid action`);
    }

    const receiver = User.findById(receiverId);
    if (!receiver) {
      throw new Error("can not send invite to this user");
    }
    const invite = new Invite({
      senderId,
      receiverId,
    });
    invite.save();
    res.send(`Invite ${action} sucessfully`);
  } catch (error) {
    res.status(500).send("inviteRouter - " + error);
  }
});

export default inviteRouter;
