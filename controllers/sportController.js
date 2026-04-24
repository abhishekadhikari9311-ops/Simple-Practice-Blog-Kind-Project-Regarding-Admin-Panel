import Sport from "../models/sport-model.js";
import User from "../models/user-model.js";

const getAllSports = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId);

    console.log(user, "user from controller");

    if (!user.isApproved) {
      return res
        .status(403)
        .json({ message: "User is not approved to fetch sports" });
    }

    const sports = await Sport.find().sort({ createdAt: -1 }).limit(5);

    console.log(sports, "sports from controller");

    res
      .status(200)
      .json({ message: "All sports fetched successfully", sports });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching sports", error: error.message });
  }
};

const addSport = async (req, res) => {
  try {
    const { title, address, content, summary, batch, category } = req.body;

    const userId = req.user._id;

    const user = await User.findById(userId);

    console.log(user, "user from controller");

    if (!user.isApproved) {
      return res
        .status(403)
        .json({ message: "User is not approved to add sports" });
    }

    const imagePath = req.file ? req.file.path : null;

    console.log(imagePath, "image path from controller");

    if (
      !title ||
      !address ||
      !content ||
      !summary ||
      !imagePath ||
      !batch ||
      !category
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    console.log(
      title,
      address,
      content,
      summary,
      batch,
      category,
      "file from controller",
    );

    const newSport = await Sport.create({
      title,
      address,
      content,
      summary,
      image: imagePath,
      batch,
      category,
    });

    console.log(newSport, "new sport created");

    res
      .status(201)
      .json({ message: "Sport added successfully", sport: newSport });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error adding sport", error: error.message });
  }
};

const editSport = async (req, res) => {
  console.log("Edit sport controller called with params:");

  try {
    const { id } = req.params;
    console.log(id, "id from controller");

    const { title, batch, content, summary, address, category } =
      req.body || {};

    console.log(
      title,
      batch,
      content,
      summary,
      address,
      category,
      "data from controller",
    );

    const userId = req.user._id;

    const user = await User.findById(userId);

    console.log(user, "user from controller");

    if (!user.isApproved) {
      return res
        .status(403)
        .json({ message: "User is not approved to edit sports" });
    }

    const imagePath = req.file ? req.file.path || req.file.secure_url : null;

    const updatedData = {};

    if (title) updatedData.title = title;
    if (address) updatedData.address = address;
    if (content) updatedData.content = content;
    if (summary) updatedData.summary = summary;
    if (batch) updatedData.batch = batch;
    if (imagePath) updatedData.image = imagePath;
    if (category) updatedData.category = category;
    const updatedSport = await Sport.findByIdAndUpdate(id, updatedData, {
      new: true,
    });

    if (!updatedSport) {
      return res.status(404).json({
        message: "Sport not found",
      });
    }

    console.log(updatedSport, "updated sport from controller");

    res.status(200).json({
      message: "Sport updated successfully",
      sport: updatedSport,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Error updating sport",
      error: error.message,
    });
  }
};

const deleteSport = async (req, res) => {
  try {
    const userId = req.user._id;

    const user = await User.findById(userId);

    console.log(user, "user from controller");

    if (!user.isApproved) {
      return res
        .status(403)
        .json({ message: "User is not approved to delete sports" });
    }

    const { id } = req.params;

    await Sport.findByIdAndDelete(id);
    res.status(200).json({ message: "Sport deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error deleting sport", error: error.message });
  }
};

export default { getAllSports, addSport, editSport, deleteSport };
