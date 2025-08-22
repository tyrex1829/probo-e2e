import { WebSocket, WebSocketServer } from "ws";
import Redis from "ioredis";
import { v4 as uuid } from "uuid";

import env from "dotenv";
env.config();

const wss = new WebSocketServer({ port: 8080 });

const subscriberClient = new Redis(
  process.env.REDIS_URL || "redis://localhost:6379"
);

const UserManager = new Map<
  WebSocket,
  {
    userId: string;
    rooms: string[];
  }
>();

const channelSubscribers = new Map<string, number>();

const subscribeChannel = (room: string) => {};

const unsubscribeChannle = (room: string) => {};

wss.on("connection", (socket) => {
  const userId = uuid();

  UserManager.set(socket, { userId, rooms: [] });

  socket.on("message", () => {
    // subscribe to pubsub channel
  });

  socket.on("close", () => {
    // unsubscribe to that pubsub channel
  });
});
