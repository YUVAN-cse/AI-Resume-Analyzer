import jwt from "jsonwebtoken";
import blacklistModel from "../models/blacklist.model.js";

function authUser(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  blacklistModel.findOne({ token }).then((blacklistedToken) => {
    if (blacklistedToken) {
      return res.status(401).json({ message: "Unauthorized" });
    }
  });
  
  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedToken;
    next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
  }
}

export  {authUser};