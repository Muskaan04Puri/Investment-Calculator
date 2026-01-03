import { useState } from "react";

const UserInput = ({ onChange, userInput }) => {

  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label htmlFor="initial-investment">Initial Investment</label>
          <input
            type="number"
            onChange={(evt) => onChange("initialInvestment", evt.target.value)}
            id="initial-investment"
            value={userInput.initialInvestment}
            required
          />
        </p>
        <p>
          <label htmlFor="annual-investment">Anual Investment</label>
          <input
            type="number"
            onChange={(evt) => onChange("annualInvestment", evt.target.value)}
            id="annual-investment"
            value={userInput.annualInvestment}
            required
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label htmlFor="expected-return">Expected Return</label>
          <input
            type="number"
            onChange={(evt) => onChange("expectedReturn", evt.target.value)}
            id="expected-return"
            value={userInput.expectedReturn}
            required
          />
        </p>
        <p>
          <label htmlFor="duration">Duration</label>
          <input
            type="number"
            onChange={(evt) => onChange("duration", evt.target.value)}
            id="duration"
            value={userInput.duration}
            required
          />
        </p>
      </div>
    </section>
  );
};

export default UserInput;
