import Process from "node:process";
import express from "express";
import bcrypt from "bcrypt";
import { connectDatabase } from "./config/database.js";
import User from "./model/User.js";
import { validdate } from "./utils/validation.js";

const app = express();

app.use(express.json());

/*
 *   CREATE NEW USER.
 */
app.post("/signup", async (req, res) => {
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

    // Encrypt password before storing to db.
    const EncryptedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      firstName,
      lastName,
      email,
      gender,
      address,
      age,
      password: EncryptedPassword,
      photoUrl,
      skills,
    });
    const createdUser = await user.save();
    res.send("Success - " + createdUser);
  } catch (err) {
    res.status(500).send("Error - " + err);
  }
});

/*
 *   USER LOGIN.
 */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    // validdate the req params.
    validdate(req.body);

    // Find user by email.
    const user = await User.find({ email });
    if (user.length === 0) {
      res.send("Login Failed - Invalid creds");
    } else {
      const compare = await bcrypt.compare(password, user[0].password);
      if (compare) {
        res.send(
          "SUCCESS - Hello " + user[0].firstName + " " + user[0].lastName,
        );
      } else {
        res.send("Login Failed - Invalid creds");
      }
    }
  } catch (err) {
    res.status(500).send("Error - " + err);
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
