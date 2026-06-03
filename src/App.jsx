import React, { useRef, useState } from "react";
import "./App.css";
function App() {
  const weight = useRef();
  const height = useRef();
  const [bmi, setBmi] = useState("0");
  const [category, setCategory] = useState("");
  const [showOutput, setShowOutput] = useState(false);

  const calculateBMI = () => {
    const w = Number(weight.current.value);
    const h = Number(height.current.value);

    if (!w || !h) {
      setBmi("Enter valid values");
      setShowOutput(true);
      return;
    }
    const result = (w / (h * h)).toFixed(2);
    setBmi(result);
    setShowOutput(true);
    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result >= 18.5 && result <= 24.9) {
      setCategory("Healthy weight");
    } else if (result >= 25.0 && result < 29.9) {
      setCategory("Overweight");
    } else if (result >= 30.0) {
      setCategory("Obesity");
    } else {
      setCategory("something went wrong");
    }
  };

  return (
    <div className="main">
      <div className="calculator">
        <h1>BMI Calculator</h1>
        <h2>(Body Mass Index)</h2>
        <div className="cell">
          <div className="age">
            <p>Age</p>
            <input type="text" placeholder="Enter Age" />
          </div>
          <div className="gender">
            <div className="male">
              <input type="radio" name="gender" defaultChecked/>
              &nbsp;
              <span>Male</span>
            </div>
            <div className="female">
              <input type="radio" name="gender" />
              &nbsp;
              <span>Female</span>
            </div>
          </div>
          <div className="bmi">
            <div className="height">
              <label htmlFor="">Height(m)</label>
              <input ref={height} type="text" placeholder="Enter Height" />
            </div>
            <div className="weight">
              <label htmlFor="">Weight(kg)</label>
              <input ref={weight} type="text" placeholder="Enter Weight" />
            </div>
          </div>
          <div className="btn">
            <button onClick={calculateBMI}>Calculate BMI</button>
          </div>
        </div>
        {showOutput && (
          <div className="output">
            <p className="one">Your BMI is:</p>
            <p className="two">{bmi}</p>
            <p className="three">You Are {category}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
