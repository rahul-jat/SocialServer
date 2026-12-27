import Process from "node:process";
import express from "express";
import { connectDatabase } from "./config/database.js";
import User from "./model/User.js";

const app = express();

app.use(express.json());

app.post("/signup", async (req, res) => {
  console.log("signup - ", req.body);
  try {
    const user = new User(req.body);
    const createdUser = await user.save();
    res.send(createdUser);
  } catch {
    res.status(400).send("bad request!", createdUser);
  }
});

app.use("/", (err, req, res, next) => {
  if (err) {
    res.send("Something wend wrong -> '/'");
  }
  console.log("Default Route 1");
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
