import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import accountsRouter from "./routes/linkedinAccounts.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/accounts", accountsRouter);

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
