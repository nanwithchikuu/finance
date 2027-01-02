import { useContext, useRef, useState } from "react";
import { FinanceContext } from "../context/FinanceContext.jsx";
const Add_Transaction = () => {
  const { amount, setAmount } = useContext(FinanceContext);
  const { addTransaction } = useContext(FinanceContext);
const { inputype, setInputype} = useContext(FinanceContext)

  const initialref = useRef("");
  const desref = useRef("");
  const cateref = useRef("");
  const datref = useRef("");

  const handleOnsubmit = (event) => {
    event.preventDefault();
    const totalIncome = initialref.current.value;
    const description = desref.current.value;
    const categories = cateref.current.value;
    const date = datref.current.value;
    setAmount(Number(totalIncome));

    initialref.current.value = "0.00₹";
    desref.current.value = "Enter description";
    cateref.current.value = "Select categories";
    datref.current.value = "please select the date ";
    console.log(
      ` ${inputype} ${totalIncome} ${description} ${categories} ${date}`,
    );

    const Transaction = {
      type: setInputype,
      id: Date.now(),
      description: description,
      amount: totalIncome,
      categories: categories,
      date: date,
    };
    addTransaction(Transaction);
  };
  return (
    <>
      <form onSubmit={handleOnsubmit}>
        <center>
          <div className="row g-3 ">
            <h1 className="form-title">Add Transaction</h1>
            <div className="first-container">
              <div className="">
                <label
                  htmlFor="type"
                  className="htmlForm-label size1 form-label "
                >
                  Type
                </label>
                <select
                  className="dropdown-effect size1"
                  id="type"
                  value={setInputype}
                  onChange={(event) => setInputype(event.target.value)}
                >
                  <option value="Expense">
                    Expense
                  </option>
                  <option value="Income"> Income</option>
                </select>
              </div>

              <div className="">
                <label
                  htmlFor="lastName"
                  className="htmlForm-label size1 form-label"
                >
                  Amount
                </label>
                <input
                  type="text"
                  ref={initialref}
                  className="htmlhtmlForm-control"
                  id="lastName"
                  placeholder="0.00₹"
                />
                <div className="invalid-feedback">
                  Valid last name is required.
                </div>
              </div>
            </div>

            <div className="col-12">
              <label htmlFor="email" className="htmlForm-label form-label size">
                Description <span></span>
              </label>
              <input
                type="text"
                ref={desref}
                className="htmlForm-control size"
                id="text"
                placeholder="Enter Description "
              />
              <div className="invalid-feedback ">Enter Description</div>
            </div>

            <div className="col-12">
              <label
                htmlFor="address"
                className="htmlForm-label size  form-label"
              >
                Category
              </label>
              <select
                className="htmlForm-control size"
                id="address"
                ref={cateref}
              >
                {inputype === "Expense" ? (
                  <>
                    <option value="Housing">Housing</option>
                    <option value="Food">Food</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Utilites">Utlities</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="shopping">Shopping</option>
                    <option value="other">other</option>
                  </>
                ) : (
                  <>
                    <option value="Salary">Salary</option>
                    <option value="Freelance">Freelance</option>
                    <option value="Investments">Investments</option>
                    <option value="Other Income ">Other Income</option>
                  </>
                )}
              </select>
            </div>

            <div className="col-12">
              <label
                htmlFor="address2"
                className="htmlForm-label form-label size"
              >
                Date <span></span>
              </label>
              <input
                type="date"
                ref={datref}
                className="htmlForm-control size"
                id="address2"
                placeholder=""
              />
            </div>
            <div className="both-button">
              <button type="button" className="btn btn-outline-secondary size1">
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary transection size1"
              >
                Add Transaction
              </button>
            </div>
          </div>
        </center>
      </form>
    </>
  );
};

export default Add_Transaction;
