import Process from "node:process";
import express from "express";
import cookieParser from "cookie-parser";

import { connectDatabase } from "./config/database.js";
import authRouter from "./routes/authRouters.js";
import userRouter from "./routes/userRouters.js";
import inviteRouter from "./routes/inviteRouters.js";
import connectionRouter from "./routes/connectionRouters.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

// mount the router on an app
app.use("/", authRouter);
app.use("/", userRouter);
app.use("/", inviteRouter);
app.use("/", connectionRouter);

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
