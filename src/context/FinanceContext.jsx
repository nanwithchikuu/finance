import { createContext, useReducer, useState } from "react";

export const FinanceContext = createContext({
  addTransaction: () => {},
});

export const FinanceProvider = ({ children }) => {
  const [amount, setAmount] = useState(0);

  const TransactionlistReducer = () => {
    // newTransaction = "this is the new Transaction"
  };

  const [initialTransaction, dispatchData] = useReducer(
    TransactionlistReducer(),
    [],
  );

  const addTransaction = (totalIncome, description, categories, date) => {
    dispatchData({
      type: "ADD TRANSACTION",
      id: Date.now(),
      income: totalIncome,
      description: description,
      categories: categories,
      date: date,
    });
  };

  return (
    <FinanceContext.Provider value={{ amount, setAmount, addTransaction}}>
      {children}
    </FinanceContext.Provider>
  );
};
