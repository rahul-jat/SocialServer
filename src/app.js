import Process from "node:process";
import express from "express";
import cookieParser from "cookie-parser";

import { connectDatabase } from "./config/database.js";
import User from "./model/User.js";
import authRouter from "./routes/authRouters.js";
import userRouter from "./routes/userRouters.js";
import inviteRouter from "./routes/inviteRouters.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

// mount the router on an app
app.use("/", authRouter);
app.use("/", userRouter);
app.use("/", inviteRouter);

//**    GET ALL USERS   */
app.get("/feed", async (req, res) => {
  try {
    const users = await User.find({});
    if (users.length === 0) {
      res.status(404).send("No Record Found");
    } else {
      res.send(users);
    }
  } catch (error) {
    res.status(500).send("Bad request - GET ALL USERS - " + error.message);
  }
});

//**    DEFAULT ROUTE FOR ERROR FALLBACK   */
app.use("/", (err, req, res, next) => {
  if (err) {
    res.send("Error - " + err.message);
  }
});

connectDatabase()
  .then(() => {
    console.log("DB connected successfully.");
    app.listen(Process.env.PORT, () => {
      console.log(
        `Express server running on http://localhost:${Process.env.PORT}`,
      );
    });
  })
  .catch((err) => {
    console.error("DB Error - ", err);
  });
