import jwt from "jsonwebtoken";
const tokenVerify = (req, res, next) => {
  try {
    const token = req.headers.authorization;

    console.log("Received token:", token);

    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No token provided" });
    }

    const isvalid = token.replace("Bearer", "").trim();
    console.log("Extracted token:", isvalid);

    // Verify the token

    const isverified = jwt.verify(isvalid, process.env.JWT_SECRET);

    console.log("Token verification result:", isverified);

    if (!isverified) {
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }

    req.user = isverified; // Attach the decoded token data to the request object
    console.log("Verified user:", req.user);
    req.token = token; // Attach the original token to the request object
    console.log("Original token:", req.token);
    const userId = isverified._id;
    console.log("User ID from token:", userId);
    next(); // Proceed to the next middleware or route handler
  } catch (error) {
    console.error("Error verifying token:", error);
    return res.status(401).json({ message: "Unauthorized" });
  }
};

export default { tokenVerify };
