import jwt from "jsonwebtoken";

const isAdmin = async (req, res, next) => {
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

const isAuthenticated = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated. Please log in again!",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error);
    return res
      .status(401)
      .json({ success: false, message: "Invalid token", error: error.message });
  }
};

const isMasjid = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated!",
      });
    }

    if (req.user.role !== "masjid") {
      return res.status(403).json({
        success: false,
        message: "Not authorized, Please login again as Masjid!",
      });
    }

    next();
  } catch (error) {
    console.error("Masjid Middleware Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while checking masjid access!",
    });
  }
};

export { isAdmin, isAuthenticated, isMasjid };
