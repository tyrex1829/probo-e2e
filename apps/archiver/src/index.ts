import Redis from "ioredis";
import { Archiver } from "./archiver";
import env from "dotenv";
env.config();

async function main() {
  const client = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

  while (true) {
    const result = await client.brpop("archiver", 0);

    if (result) {
      const [_key, value] = result;

      const parsed = JSON.parse(value);
      console.log(parsed);

      Archiver.getInstance().process(parsed);
    }
  }
}

main();
