import { createContext, useReducer, useState } from "react";

export const FinanceContext = createContext({
  addTransaction: () => {}
});

export const FinanceProvider = ({ children }) => {
  const [amount, setAmount] = useState(0);

  const TransactionlistReducer = () => {
    newtransaction = ''
  }

  const [initialTransaction, dispatchDate] = useReducer(TransactionlistReducer(), [])

  const addTransaction = (totalIncome, description, categories, date) =>  {

  }

  return (

    <FinanceContext.Provider value={{ amount, setAmount }}>
      {children}

    </FinanceContext.Provider>
  )

}