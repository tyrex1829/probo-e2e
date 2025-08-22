import express from "express";
import cors from "cors";
import { userRouter } from "./routes/user";
import { eventRouter } from "./routes/event";
import { balanceRouter } from "./routes/balance";
import { tradeRouter } from "./routes/trade";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/v1/user", userRouter);
app.use("/api/v1/event", eventRouter);
app.use("/api/v1/balance", balanceRouter);
app.use("/api/v1/trade", tradeRouter);

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running" });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
