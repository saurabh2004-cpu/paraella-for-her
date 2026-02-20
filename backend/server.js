import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";
import connectMongoDB from "./config/mongodb.js";
// import connectcloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import serviceRouter from "./routes/serviceRoute.js";
import subserviceRouter from "./routes/subserviceRoute.js";
import whyneedRouter from "./routes/whyneedRoute.js";
import whydoneRouter from "./routes/whydoneRoute.js";
import faqsRouter from "./routes/faqsRoute.js";
import podcastRouter from "./routes/podcastRoute.js";
import testimonialRouter from "./routes/testimonialRoute.js";
import formRouter from "./routes/formRoute.js";
import blogRouter from "./routes/blogRoute.js";
import receipeRouter from "./routes/receipeRoute.js";

// App Config
const app = express();
configDotenv();
const port = process.env.PORT || 3000;
connectMongoDB();
// connectcloudinary();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(cors());
const allowedOrigins = process.env.CLIENT_URLS?.split(",").map((origin) =>
  origin.trim(),
);
// app.use(
//   cors({
//     origin: (origin, callback) => {
//       if (!origin) return callback(null, true);

//       if (allowedOrigins.includes(origin)) {
//         return callback(null, true);
//       } else {
//         return callback(new Error("Not allowed by CORS"));
//       }
//     },
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,
//   }),
// );
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests like Postman / mobile apps (no origin)
      if (!origin) return callback(null, true);

      console.log("Incoming Origin:", origin);

      const isAllowed = allowedOrigins.some((allowed) => {
        // Exact match
        if (origin === allowed) return true;

        // Handle domain match (ignore http/https)
        const cleanAllowed = allowed.replace(/^https?:\/\//, "");
        return origin.includes(cleanAllowed);
      });

      if (isAllowed) {
        return callback(null, true);
      }

      console.log("Blocked by CORS:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

// api end points
app.use("/api/admin", adminRouter);
app.use("/api/service", serviceRouter);
app.use("/api/subservice", subserviceRouter);
app.use("/api/whyneed", whyneedRouter);
app.use("/api/whydone", whydoneRouter);
app.use("/api/faqs", faqsRouter);
app.use("/api/podcast", podcastRouter);
app.use("/api/testimonial", testimonialRouter);
app.use("/api/form", formRouter);
app.use("/api/blog", blogRouter);
app.use("/api/receipe", receipeRouter);

// server start
app.get("/", (req, res) => {
  res.send("Para Ella For Her server is working!");
});

app.listen(port, () =>
  console.log("Server started on PORT : http://localhost:" + port),
);
