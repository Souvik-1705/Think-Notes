import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import noteRoutes from "../routes/noteRoutes.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", noteRoutes);

app.get("/", (req, res) => {
  res.send("Notes API Running 🚀");
});

const port=process.env.PORT;
app.listen(port,()=>{
  console.log(`Server running at http://localhost:${port}`);
})

export default app;
