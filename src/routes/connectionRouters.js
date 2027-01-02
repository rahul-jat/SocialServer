import express from "express";
import Invite from "../model/Invite.js";
import { userAuth } from "../middlewares/auth.js";
import {
  RECIEVER_INVITE_ACTIONS,
  USER_CONNECTION_DATA,
  INVITE_ACTIONS_STATUS_MAP,
} from "../utils/constants.js";

const connectionRouter = express.Router();

connectionRouter.get("/connection/list", userAuth, async (req, res) => {
  try {
    const user = req.user;

    const connections = await Invite.find({
      status: INVITE_ACTIONS_STATUS_MAP[RECIEVER_INVITE_ACTIONS.ACCEPT],
      $or: [{ senderId: user._id }, { receiverId: user._id }],
    })
      .populate("senderId", USER_CONNECTION_DATA)
      .populate("receiverId", USER_CONNECTION_DATA);

    const data = connections.map((connection) => {
      if (connection.senderId._id.equals(user._id)) {
        return connection.receiverId;
      } else {
        return connection.senderId;
      }
    });
    return res.json({
      message: `All connection for ${user.firstName}`,
      count: data.length,
      data,
    });
  } catch (error) {
    throw new Error("bad request " + error);
  }
});

export default connectionRouter;
