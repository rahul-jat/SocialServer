import express from "express";
import User from "../model/User.js";
import { userAuth } from "../middlewares/auth.js";
import Invite from "../model/Invite.js";
import { INVITE_ACTIONS_STATUS_MAP } from "../utils/constants.js";

const userRouter = express.Router();

// GET PROFILE.
userRouter.get("/profile", userAuth, (req, res) => {
  try {
    res.send(req.user);
  } catch (err) {
    res.status(500).send("Error - " + err);
  }
});

//**    GET ALL USERS   */
userRouter.get("/list", userAuth, async (req, res) => {
  try {
    const page = req.query.page || 1;
    let limit = req.query.limit || 10;
    if (limit > 50) {
      limit = 50;
    }
    const skip = (page - 1) * limit;
    const users = await User.find({}).skip(skip).limit(limit).toDisplayData();
    if (users.length === 0) {
      res.status(404).send("No Record Found");
    } else {
      res.json({ conut: users.length, data: users });
    }
  } catch (error) {
    res.status(500).send("Bad request - GET ALL USERS - " + error.message);
  }
});

//**   Update USER BY ID   */
userRouter.patch("/user", userAuth, async (req, res) => {
  const userId = req.user._id;
  const data = req.body;
  try {
    const updateUser = await User.findByIdAndUpdate(userId, data, {
      runValidators: true,
    });
    if (!updateUser) {
      res.status(404).send("User not found");
    } else {
      res.send(updateUser);
    }
  } catch (error) {
    res.status(500).send("Bad request - Update USER BY ID. " + error.message);
  }
});

//**    DELETE USER ID   */
userRouter.delete("/user", userAuth, async (req, res) => {
  const userId = req.body.userId;
  try {
    const deleteUser = await User.findByIdAndDelete(userId);
    if (!deleteUser) {
      res.status(404).send("Not Found");
    } else {
      res.send(deleteUser);
    }
  } catch (error) {
    res.status(500).send("Bad request [DELETE USER ID] - " + error.message);
  }
});

//**    GET ALL USERS   */
userRouter.get("/feed", userAuth, async (req, res) => {
  try {
    const loggedInUser = req.user;
    const page = req.query.page || 1;
    let limit = req.query.limit || 10;
    if (limit > 50) {
      limit = 50;
    }
    const skip = (page - 1) * limit;

    const nonPandingStatus = Object.values(INVITE_ACTIONS_STATUS_MAP)
      .filter((status) => status !== "Pending")
      .map((status) => ({ status }));

    const usersToHide = await Invite.find({
      $and: [
        { $or: [...nonPandingStatus] },
        {
          $or: [
            { senderId: loggedInUser._id },
            { receiverId: loggedInUser._id },
          ],
        },
      ],
    });

    const usersIdsToHide = usersToHide.map((invite) => {
      if (invite.senderId.equals(loggedInUser._id)) {
        return { _id: invite.receiverId };
      } else {
        return { _id: invite.senderId };
      }
    });

    const userFeed = await User.find({
      $nor: [{ _id: loggedInUser._id }, ...usersIdsToHide],
    })
      .skip(skip)
      .limit(limit)
      .toDisplayData();
    res.json({ conut: userFeed.length, data: userFeed });
  } catch (error) {
    res.status(500).send("Something is wrong - " + error);
  }
});

export default userRouter;
