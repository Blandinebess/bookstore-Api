import express from "express";
import bookRoutes from "./routes/bookroutes.js";
import logger from "./middleware/logger.js";

const app = express();

app.use(express.json());
app.use(logger); // Logs every request
app.use("/api", bookRoutes);
export default app;
