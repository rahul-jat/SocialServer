import Process from "node:process";
import jwt from "jsonwebtoken";
import User from "../model/User.js";

const userAuth = async (req, res, next) => {
  try {
    const token = req?.cookies?.["social-token"];
    if (!token) {
      throw new Error("UserAuth - No valid session - ");
    }

    const verifiedToken = await jwt.verify(token, Process.env.JWT_SECRET);

    const userId = verifiedToken._id;
    const userDetails = await User.findById(userId);
    if (!userDetails) {
      throw new Error("UserAuth - user not found");
    }
    req.user = userDetails;
    next();
  } catch (error) {
    throw new Error("UserAuth - " + error);
  }
};

export { userAuth };
