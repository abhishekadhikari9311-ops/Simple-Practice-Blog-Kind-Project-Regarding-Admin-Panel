import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import userRouter from "./routes/user-routes.js";
import connectDB from "./config/database.js";
import sportRouter from "./routes/sport-routes.js";
import adminRouter from "./routes/admin-route.js";
import categoryRouter from "./routes/category-routes.js";

dotenv.config();

const app = express();

const corsOptions = {
  origin: "http://localhost:5173", // Replace with your frontend URL
  methods: "GET,POST,PUT,DELETE,PATCH,HEAD",
  credentials: true,
};

app.use(cors(corsOptions));

connectDB(); //connecting to database

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/user", userRouter);

app.use("/api/sport", sportRouter);
app.use("/api/admin", adminRouter);

app.use("/api/category", categoryRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
