import User from "../models/user-model.js";

const getAllUsers = async (req, res) => {
  try {
    const user = req.user;
    console.log("Admin controller getAllUsers called with user:", user);

    const users = await User.find().select({ password: 0 }); // Exclude password field
    console.log("Users fetched from database:", users);

    res.status(200).json({ users });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching users", error: error.message });
  }
};

const editUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const { userName, email, role, phoneNumber, isEmailVerified, isApproved } =
      req.body;

    const updateUser = await User.findByIdAndUpdate(
      {
        _id: userId,
      },
      {
        userName,
        email,
        role,
        phoneNumber,
        isEmailVerified,
        isApproved,
      },
      { new: true },
    ).select({ password: 0 }); // Exclude password field

    if (!updateUser) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("User updated in database:", updateUser);

    res.status(200).json({ message: "User updated successfully", updateUser });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error editing user", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const deletedUser = await User.findByIdAndDelete({ _id: userId });

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    console.log("User deleted from database:", deletedUser);
    res.status(200).json({ message: "User deleted successfully", deletedUser });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting user", error: error.message });
  }
};

const toggleApproval = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("User found for toggling approval:", user);

    const approvalStatus = !user.isApproved;

    const updatedUser = await User.findByIdAndUpdate(
      userId,

      { isApproved: approvalStatus },
      { new: true },
    );
    console.log("User approval status toggled in database:", updatedUser);

    res.status(200).json({
      message: "User approval status toggled successfully",
      updatedUser,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error toggling approval", error: error.message });
  }
};

export default { getAllUsers, editUser, deleteUser, toggleApproval };
