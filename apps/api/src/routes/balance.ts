import { Router } from "express";
import { RedisManager } from "../config/redisManager";

export const balanceRouter: Router = Router();

// did post because of no auth, so send userId in body to check balance
balanceRouter.post("/check", async (req, res) => {
  const { userId } = req.body;

  const response = await RedisManager.getInstance().EngineProcessor({
    type: "check_balance",
    payload: {
      userId,
    },
  });

  res.status(response.status).json({ available: response.payload.available });
});

balanceRouter.post("/addmoney", async (req, res) => {
  let { userId, amount } = req.body;
  amount *= 100;

  const response = await RedisManager.getInstance().EngineProcessor({
    type: "add_money",
    payload: {
      userId,
      amount,
    },
  });

  res
    .status(response.status)
    .json({ message: response.payload.engineresponse });
});

balanceRouter.post("/mint", async (req, res) => {
  const { userId, noOfTokens, event } = req.body;

  const response = await RedisManager.getInstance().EngineProcessor({
    type: "mint_tokens",
    payload: {
      userId,
      noOfTokens,
      event,
    },
  });

  res
    .status(response.status)
    .json({ message: response.payload.engineresponse });
});

// setup razor pay here
// balanceRouter.post("/createOrder", async (req, res) => {
//   const { amount } = req.body;

//   const options = {
//     amount: amount * 100,
//     currency: "INR",
//     receipt: `receipt_order_1`,
//   };

//   try {
//     // setup razor pay here
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "something went wrong with payment",
//     });
//   }
// });

// verify the payment with razor pay
