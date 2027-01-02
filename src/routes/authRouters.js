import express, { response } from "express";

import User from "../model/User.js";
import { validdate } from "../utils/validation.js";
import { hashPassword } from "../utils/hashing.js";

const authRouter = express.Router();

//**    SIGNUP NEW USER     **//
authRouter.post("/signup", async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      gender,
      address,
      age,
      password,
      photoUrl,
      skills,
    } = req.body;

    // validdate the req params.
    validdate(req.body);

    // create a hash of pass before storing to db.
    const hashedPassword = await hashPassword(password);

    const user = new User({
      firstName,
      lastName,
      email,
      gender,
      address,
      age,
      password: hashedPassword,
      photoUrl,
      skills,
    });

    const createdUser = await user.save();
    res.send("Success - " + createdUser);
  } catch (err) {
    res.status(500).send("Error - " + err);
  }
});

//**    USER LOGIN   **//
authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // validdate the Creds.
    validdate(req.body);

    // Find user by email.
    const user = await User.findOne({ email });

    if (!user) {
      res.send("Login Failed - Invalid creds");
    } else {
      const isAuthenticated = await user.verifyPassword(password);
      if (isAuthenticated) {
        const token = await user.createSessionToken();
        res.cookie("social-token", token);
        res.send("SUCCESS - Hello " + user.firstName + " " + user.lastName);
      } else {
        res.send("Login Failed - Invalid creds");
      }
    }
  } catch (err) {
    res.status(500).send("Error - " + err);
  }
});

authRouter.post("/logout", async (request, response) => {
  await response.clearCookie("social-token", "");
  response.send("user logged out.");
});

export default authRouter;
