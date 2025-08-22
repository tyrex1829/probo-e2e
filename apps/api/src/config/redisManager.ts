import Redis from "ioredis";
import { v4 as uuidv4 } from "uuid";
import { MessageFromEngine, MessageFromApi } from "@repo/common";

export class RedisManager {
  private client: Redis;
  private publisher: Redis;
  private static instance: RedisManager;

  constructor() {
    this.client = new Redis(process.env.REDIS_URL || "redis://localhost:6379");
    console.log("Client connected to redis");

    this.publisher = new Redis(
      process.env.REDIS_URL || "redis://localhost:6379"
    );
    console.log("Publisher connected to redis");
  }

  public static getInstance() {
    if (!this.instance) {
      this.instance = new RedisManager();
    }
    return this.instance;
  }

  public async EngineProcessor(
    message: MessageFromApi
  ): Promise<MessageFromEngine> {
    console.log(message);

    return new Promise<MessageFromEngine>(async (resolve, reject) => {
      const id = uuidv4();

      const timer = setTimeout(() => {
        this.client.unsubscribe(id);
        this.client.removeListener("message", onMessage);
        reject(new Error("EngineProcessor timed out after 5000ms"));
      }, 5000);

      const onMessage = (channel: string, messageStr: string) => {
        if (channel === id) {
          clearTimeout(timer);
          this.client.unsubscribe(id);
          this.client.removeListener("message", onMessage);
          resolve(JSON.parse(messageStr));
        }
      };

      this.client.on("message", onMessage);

      await this.client.subscribe(id);
      console.log("Subscribed to channel", id);

      await this.publisher.lpush(
        "engineMessage",
        JSON.stringify({ clientId: id, message })
      );
      console.log("pushed to engine from redis");
    });
  }
}
