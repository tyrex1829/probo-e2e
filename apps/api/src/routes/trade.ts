import { Router } from "express";
import { RedisManager } from "../config/redisManager";

export const tradeRouter: Router = Router();

tradeRouter.post("/buy", async (req, res) => {
  const { userId, noOfTokens, type, event, price } = req.body;
  if (
    typeof userId !== "string" ||
    typeof noOfTokens !== "number" ||
    (type !== "YES" && type !== "NO") ||
    typeof event !== "string" ||
    typeof price !== "number"
  ) {
    res.status(400).json({ error: "invalid types" });
    return;
  }

  const response = await RedisManager.getInstance().EngineProcessor({
    type: "buy_tokens",
    payload: {
      userId,
      noOfTokens,
      type,
      event,
      price,
    },
  });

  res
    .status(response.status)
    .json({ message: response.payload.engineresponse });
});

tradeRouter.post("/sell", async (req, res) => {
  const { userId, noOfTokens, type, event, price } = req.body;

  if (
    typeof userId !== "string" ||
    typeof noOfTokens !== "number" ||
    (type !== "YES" && type !== "NO") ||
    typeof event !== "string" ||
    typeof price !== "number"
  ) {
    res.status(400).json({ error: "invalid types" });
    return;
  }

  const response = await RedisManager.getInstance().EngineProcessor({
    type: "sell_tokens",
    payload: {
      userId,
      noOfTokens,
      type,
      event,
      price,
    },
  });

  res
    .status(response.status)
    .json({ message: response.payload.engineresponse });
});

tradeRouter.post("/reset", async (_, res) => {
  const response = await RedisManager.getInstance().EngineProcessor({
    type: "reset",
  });

  res
    .status(response.status)
    .json({ message: response.payload.engineresponse });
});
