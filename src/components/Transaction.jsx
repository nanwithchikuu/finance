import { RiDeleteBin6Line } from "react-icons/ri";
import { useContext } from "react";
import { FinanceContext } from "../context/FinanceContext";

const Transaction = () => {
  const { transactions } = useContext(FinanceContext);
  console.log(transactions)
  return (
    <>
      <div className="container-2 text-style">
        <p>Recent Transaction</p>

        {transactions.map((item) => (
          <div className="trans-container"key={item.id}>
            <div className="right-side">
              <div className="discription">{item.description}</div>

              <div className="data-and-food">
                <div className="catogories">{item.categories}                                          
                </div>
                <div className="date">{item.date}</div>
              </div>
            </div>

            <div className="left-side">
              <div className="deletebutton">
                <RiDeleteBin6Line />
              </div>

              <div className="spending">
                {item.type === "Income" ? "+" : "-" 
                }₹{item.amount}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Transaction;
