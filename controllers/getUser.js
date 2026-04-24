import User from "../models/user-model.js";

const getUser = async (req, res) => {
  try {
    const user = req.user;

    const result = await User.findById({ _id: user._id }).select("-password");

    res.status(200).json({
      success: true,
      user: result,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export default { getUser };
