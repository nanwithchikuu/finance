import { createContext, useReducer, useState } from "react";

export const FinanceContext = createContext({
  addTransaction: () => {},
});

export const FinanceProvider = ({ children, }) => {
  const [amount, setAmount] = useState(0);
  const [transactions, setTransaction] = useState([]);
  const [inputype, setInputype] = useState("Expense");
  const addTransaction = (Transaction) => {
    setTransaction((prev) => [...prev, Transaction]);
  };
console.log(setInputype)
  return (
    <FinanceContext.Provider 
    value={{
      amount,
      setAmount,
      transactions,
      addTransaction,
      inputype,
      setInputype,
    }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
