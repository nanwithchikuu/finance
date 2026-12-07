import { RiDeleteBin6Line } from "react-icons/ri";
import { useContext } from "react";
import {FinanceContext} from "../context/FinanceContext"
const Transaction = () => {
  const {addTransaction} = useContext(FinanceContext)
  return (
    <>
      <div className="container-2 text-style">
        <p>Recent Transaction</p>
        <div className="trans-container ">
          <div className="right-side">
            <div className="discription">{addTransaction.description}</div>
            <div className="data-and-food">
              <div className="catogories">{addTransaction.categories}</div>
              <div className="date">{Date}</div>
            </div>
          </div>
          <div className="left-side">
            <div className="deletebutton">
              <RiDeleteBin6Line />
            </div>
            <div className="spending">-1000</div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Transaction;
