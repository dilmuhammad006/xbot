interface Flow {
  step: "amount" | "type";
  amount?: number;
}

export const incomeSessions = new Map<number, Flow>();
export const expenseSessions = new Map<number, Flow>();
