import Redis from "ioredis";
import { Engine } from "./trade/engine";

import env from "dotenv";
env.config();

async function main() {
  const client = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

  while (true) {
    const result = await client.brpop("engineMessages", 0);

    if (result) {
      console.log(result);

      const [_key, value] = result;

      const parsed = JSON.parse(value.toString());

      console.log(parsed);

      Engine.getInstance().process(parsed);
    }
  }
}

main();
