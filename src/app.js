import Process from "node:process";
import express from "express";
import { connectDatabase } from "./config/database.js";
import User from "./model/User.js";

const app = express();

app.use(express.json());

/*
 *   CREATE NEW USER.
 */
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

/*
 *   GET USER BY EMAIL.
 */
app.get("/userByEmail", async (req, res) => {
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

/*
 *   GET ALL USERS.
 */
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

/*
 *   Update USER BY ID.
 */
app.patch("/user", async (req, res) => {
  const userId = req.body.userId;
  const data = req.body;
  try {
    const updateUser = await User.findByIdAndUpdate(userId, data);
    if (!updateUser) {
      res.status(404).send("User not found");
    } else {
      res.send(updateUser);
    }
  } catch (error) {
    res.status(500).send("Bad request - Update USER BY ID. " + error.message);
  }
});

/*
 *   DELETE USER ID.
 */
app.delete("/user", async (req, res) => {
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

/*
 *   DEFAUKT ROUTE FOR ERROR FALLBACK.
 */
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
