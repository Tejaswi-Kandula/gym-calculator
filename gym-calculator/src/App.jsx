import { useState } from "react";
import "./App.css";

function App() {
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [gender, setGender] = useState("female");
  const [goal, setGoal] = useState("loss");

  const [calories, setCalories] = useState(null);
  const [protein, setProtein] = useState(null);

  const calculate = () => {
    if (!age || !weight || !height) {
      alert("Please fill all fields");
      return;
    }

    let bmr;

    if (gender === "male") {
      bmr =
        10 * Number(weight) +
        6.25 * Number(height) -
        5 * Number(age) +
        5;
    } else {
      bmr =
        10 * Number(weight) +
        6.25 * Number(height) -
        5 * Number(age) -
        161;
    }

    let finalCalories = bmr * 1.4;

    if (goal === "loss") {
      finalCalories -= 500;
    } else if (goal === "gain") {
      finalCalories += 300;
    }

    let proteinNeed;

    if (goal === "loss") {
      proteinNeed = Number(weight) * 2;
    } else {
      proteinNeed = Number(weight) * 1.6;
    }

    setCalories(Math.round(finalCalories));
    setProtein(Math.round(proteinNeed));
  };

  return (
    <div className="container">
      <h1>Gym Calorie & Protein Calculator</h1>

      <p className="subtitle">
        Calculate your daily calorie and protein requirements based on your
        fitness goals.
      </p>

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <select
        value={gender}
        onChange={(e) => setGender(e.target.value)}
      >
        <option value="female">Female</option>
        <option value="male">Male</option>
      </select>

      <select
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      >
        <option value="loss">Weight Loss</option>
        <option value="maintain">Maintain Weight</option>
        <option value="gain">Weight Gain</option>
      </select>

      <button className="calculate-btn" onClick={calculate}>
        Calculate
      </button>

      {calories && (
        <div className="result">
          <h2>Your Results</h2>

          <div className="result-card">
            <h3>{calories}</h3>
            <p>Calories / Day</p>
          </div>

          <div className="result-card">
            <h3>{protein} g</h3>
            <p>Protein / Day</p>
          </div>
        </div>
      )}

      <div className="footer">
        <h3>Tejaswi Kandula</h3>
        <p>kandulatejaswi2007@gmail.com</p>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noreferrer"
        >
          <button className="digital-btn">
            Built for Digital Heroes
          </button>
        </a>
      </div>
    </div>
  );
}

export default App;