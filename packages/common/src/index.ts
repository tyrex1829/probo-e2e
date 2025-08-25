export type MessageFromEngine = {
  type: string;
  status: number;
  payload: {
    engineresponse?: string;
    available?: number;
    locked?: number;
  };
};

export interface Balances {
  available: number;
  locked: number;
}

export interface StockBalances {
  [stockName: string]: {
    YES: {
      available: number;
      locked: number;
    };
    NO: {
      available: number;
      locked: number;
    };
  };
}

export interface Orderbook {
  YES: {
    bids: TradeValues;
    asks: TradeValues;
  };
  NO: {
    bids: TradeValues;
    asks: TradeValues;
  };
}

export type TradeValues = Record<number, PriceValue>;

export interface PriceValue {
  total: number;
  orders: TradeOrder[];
}

export interface TradeOrder {
  userId: string;
  quantity: number;
}

export type MessageFromApi =
  | {
      type: "create_user";
      payload: {
        userId: string;
      };
    }
  | {
      type: "create_event";
      payload: {
        eventName: string;
      };
    }
  | {
      type: "add_money";
      payload: {
        userId: string;
        amount: number;
      };
    }
  | {
      type: "check_balance";
      payload: {
        userId: string;
      };
    }
  | {
      type: "mint_tokens";
      payload: {
        userId: string;
        event: string;
        noOfTokens: number;
      };
    }
  | {
      type: "buy_tokens";
      payload: {
        userId: string;
        event: string;
        noOfTokens: number;
        type: YesNo;
        price: number;
      };
    }
  | {
      type: "sell_tokens";
      payload: {
        userId: string;
        event: string;
        noOfTokens: number;
        type: YesNo;
        price: number;
      };
    }
  | {
      type: "reset";
    };

export type YesNo = "YES" | "NO";

export type ArchiverMessage =
  | {
      type: "balance";
      payload: {
        userId: string;
        available: number;
        locked: number;
      };
    }
  | {
      type: "mint";
      payload: {
        userId: string;
        event: string;
        balanceAvailable: number;
        yesStockAvailable: number;
        noStockAvailable: number;
      };
    };

export type WsMessage = {
  YES: {
    asks: tradeTotal;
  };
  NO: {
    asks: tradeTotal;
  };
};

export type tradeTotal = Record<string, number>;
