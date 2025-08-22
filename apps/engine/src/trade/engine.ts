import {
  Balances,
  MessageFromApi,
  Orderbook,
  StockBalances,
} from "@repo/common";
import fs from "fs";

export class Engine {
  private orderBook: Map<string, Orderbook>;
  private balances: Map<string, Balances>;
  private stockBalances: Map<string, StockBalances>;
  private static instance: Engine;

  constructor() {
    let snapshot = null;

    try {
      if (process.env.WITH_SNAPSHOT === "true") {
        snapshot = fs.readFileSync("./snapshot.json");
      }
    } catch (error) {
      console.log("no snapshot found", error);
    }

    if (snapshot) {
      const snapshotSnapshot = JSON.parse(snapshot.toString());

      this.orderBook = new Map(snapshotSnapshot.orderBook);
      this.balances = new Map(snapshotSnapshot.balances);
      this.stockBalances = new Map(snapshotSnapshot.stockBalances);
    } else {
      this.orderBook = new Map();
      this.stockBalances = new Map();
      this.balances = new Map();
    }

    setInterval(() => {
      this.saveSnapshot();
    }, 1000 * 3);
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new Engine();
    }
    return this.instance;
  }

  saveSnapshot() {
    const snapshotSnapshot = {
      orderBook: Array.from(this.orderBook.entries()),
      stockBalances: Array.from(this.stockBalances.entries()),
      balances: Array.from(this.balances.entries()),
    };

    fs.writeFileSync(
      "./snapshot.json",
      JSON.stringify(snapshotSnapshot, null, 2)
    );

    // save to s3 using pre signed url
  }

  process({
    message,
    clientId,
  }: {
    message: MessageFromApi;
    clientId: string;
  }) {
    switch (message.type) {
      case "create_user":
        try {
        } catch (error) {}
    }
  }
}
