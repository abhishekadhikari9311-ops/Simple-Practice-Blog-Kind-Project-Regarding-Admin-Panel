const adminMiddleware = async (req, res, next) => {
  try {
    console.log("Admin middleware called with user:", req.user);

    const user = req.user;
    console.log("Admin middleware user:", user);

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: Admins only" });
    }

    next();
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error verifying admin", error: error.message });
  }
};

export default adminMiddleware;
