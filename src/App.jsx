import { useState } from "react";
import "./App.css";

const Button = ({ handleClick, text }) => {
  return <button onClick={handleClick}>{text}</button>;
};

const StatisticLine = ({ text, value }) => {
  return (
    <p>
      {text}: {value}
    </p>
  );
};

const Statistics = ({ breastfed, bottle, pumped }) => {
  const total = breastfed + bottle + pumped;

  if (total === 0) {
    return <p>No data collected yet</p>;
  }

  return (
    <div>
      <h2>Statistics</h2>
      <StatisticLine text="Breastfed 🤱" value={breastfed} />
      <StatisticLine text="Bottle 🍼" value={bottle} />
      <StatisticLine text="Pumped 💧" value={pumped} />
      <StatisticLine text="Total" value={total} />
    </div>
  );
};

function App() {
  const [breastfed, setBreastfed] = useState(0);
  const [bottle, setBottle] = useState(0);
  const [pumped, setPumped] = useState(0);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>🍼 Newborn Feeding Tracker</h1>

      <Button handleClick={() => setBreastfed(breastfed + 1)} text="Breastfed 🤱" />
      <Button handleClick={() => setBottle(bottle + 1)} text="Bottle 🍼" />
      <Button handleClick={() => setPumped(pumped + 1)} text="Pumped 💧" />

      <Statistics breastfed={breastfed} bottle={bottle} pumped={pumped} />
    </div>
  );
}

export default App;