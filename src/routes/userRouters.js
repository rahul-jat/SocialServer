import express from "express";
import User from "../model/User.js";
import { userAuth } from "../middlewares/auth.js";

const userRouter = express.Router();

//**    GET USER BY EMAIL   */
userRouter.get("/userByEmail", async (req, res) => {
  const userEmail = req.body.email;
  try {
    const user = await User.find({ email: userEmail });
    if (user.length === 0) {
      res.status(404).send("User Not Found");
    } else {
      res.send(user);
    }
  } catch (err) {
    res.status(500).send("Bad request - GET USER BY EMAIL - " + err.message);
  }
});

// GET PROFILE.
userRouter.get("/profile", userAuth, (req, res) => {
  try {
    res.send(req.user);
  } catch (err) {
    res.status(500).send("Error - " + err);
  }
});

//**   Update USER BY ID   */
userRouter.patch("/user", userAuth, async (req, res) => {
  const userId = req.body.userId;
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

export default userRouter;
