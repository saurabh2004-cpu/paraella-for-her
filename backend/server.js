import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";
import connectMongoDB from "./config/mongodb.js";
import connectcloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import serviceRouter from "./routes/serviceRoute.js";
import subserviceRouter from "./routes/subserviceRoute.js";
import whyneedRouter from "./routes/whyneedRoute.js";
import whydoneRouter from "./routes/whydoneRoute.js";
import faqsRouter from "./routes/faqsRoute.js";

// App Config
const app = express();
configDotenv();
const port = process.env.PORT || 3000;
connectMongoDB();
connectcloudinary();

// middlewares
app.use(express.json());
app.use(cors());

// api end points
app.use("/api/admin", adminRouter);
app.use("/api/service", serviceRouter);
app.use("/api/subservice", subserviceRouter);
app.use("/api/whyneed", whyneedRouter);
app.use("/api/whydone", whydoneRouter);
app.use("/api/faqs", faqsRouter);

// server start
app.get("/", (req, res) => {
  res.send("Para Ella For Her server is working!");
});

app.listen(port, () =>
  console.log("Server started on PORT : http://localhost:" + port)
);
