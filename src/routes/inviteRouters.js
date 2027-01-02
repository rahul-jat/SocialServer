import express from "express";
import { userAuth } from "../middlewares/auth.js";
import User from "../model/User.js";
import Invite from "../model/Invite.js";
import {
  USER_CONNECTION_DATA,
  RECIEVER_INVITE_ACTIONS,
  INVITE_ACTIONS_STATUS_MAP,
} from "../utils/constants.js";

const inviteRouter = express.Router();

inviteRouter.get("/invite/list", userAuth, async (req, res) => {
  try {
    const user = req.user;
    const inviteList = await Invite.find({
      receiverId: user._id,
    }).populate("senderId", USER_CONNECTION_DATA);

    return res.json({
      message: "All the pending request",
      count: inviteList.length,
      data: inviteList.map((invite) => ({
        requestId: invite._id,
        sender: invite.senderId,
      })),
    });
  } catch (error) {
    res.status(500).send("inviteRouter - " + error);
  }
});

inviteRouter.post("/invite/send/:userId", userAuth, async (req, res) => {
  try {
    const senderId = req.user._id;
    const receiverId = req.params.userId;
    const receiver = await User.findById(receiverId).toDisplayData();
    console.log({ receiver });

    if (!receiver) {
      throw new Error("can not send invite to this user");
    }

    const alreadyInvited = await Invite.findOne({
      senderId: senderId,
      receiverId: receiverId,
    });
    if (alreadyInvited) {
      console.log({ alreadyInvited });

      return res
        .status(401)
        .send(`Request is already in ${alreadyInvited.status} status`);
    }

    const invite = new Invite({
      senderId,
      receiverId,
    });
    await invite.save();
    console.log({ invite });

    return res.send(`Invite send sucessfully`);
  } catch (error) {
    res.status(500).send("inviteRouter - " + error);
  }
});

// Invite accept, ignore ,
inviteRouter.post("/invite/:action/:requestId", userAuth, async (req, res) => {
  try {
    const user = req.user;
    const action = req.params.action;
    const requestId = req.params.requestId;
    console.log({ action, requestId });

    if (!Object.values(RECIEVER_INVITE_ACTIONS).includes(action)) {
      throw new Error(`${action} is not valid action`);
    }

    const request = await Invite.findOne({
      _id: requestId,
      receiverId: user._id,
    });

    if (!request) {
      return res.status(401).send("Invailid request ");
    } else {
      if (request.status === INVITE_ACTIONS_STATUS_MAP["send"]) {
        await Invite.findOneAndUpdate(
          { _id: requestId },
          {
            status: INVITE_ACTIONS_STATUS_MAP[action],
          },
        );
        res.send(`Invite ${action}+ed successfully`);
      } else {
        return res
          .status(401)
          .send(`Invite already have "${request.status}" status`);
      }
    }
  } catch (error) {
    res.status(500).send("inviteRouter - " + error);
  }
});

export default inviteRouter;
