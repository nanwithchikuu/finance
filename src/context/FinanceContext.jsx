import { createContext, useState } from "react";

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [amount, setAmount] = useState(0);
  
  return (

    <FinanceContext.Provider value={{ amount, setAmount }}>
      {children}

    </FinanceContext.Provider>
  )

}