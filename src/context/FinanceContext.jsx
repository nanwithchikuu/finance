import { createContext, useReducer, useState } from "react";

export const FinanceContext = createContext({
  addTransaction: () => {},
});

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransaction] = useState([]);
  const addTransaction = (Transaction) => {
    setTransaction((prev) => [...prev, Transaction]);
  };

  return (
    <FinanceContext.Provider 
    value={{
      transactions,
      addTransaction,
    }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
