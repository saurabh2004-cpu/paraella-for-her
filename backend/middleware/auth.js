import jwt from "jsonwebtoken";

export const isAdmin = async (req, res, next) => {
  try {
    let token = req.headers["authorization"];
    if (!token) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again",
      });
    }

    // Remove Bearer if present
    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again",
      });
    }
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
