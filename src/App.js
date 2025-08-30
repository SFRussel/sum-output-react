import React, { useState } from 'react';
import './App.css';

function App() {
  // State to store input values and result
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [sum, setSum] = useState(0);

  // Handle input changes
  const handleValue1Change = (e) => setValue1(e.target.value);
  const handleValue2Change = (e) => setValue2(e.target.value);

  // Calculate sum when button is clicked
  const calculateSum = () => {
    const num1 = parseFloat(value1);
    const num2 = parseFloat(value2);
    if (!isNaN(num1) && !isNaN(num2)) {
      setSum(num1 + num2);
    } else {
      alert('Please enter valid numbers in both fields.');
    }
  };

  return (
    <div className="container">
      <h1>Sum Calculator</h1>
      
      <label htmlFor="value1">Value 1:</label>
      <input 
        type="number" 
        id="value1" 
        value={value1} 
        onChange={handleValue1Change} 
        placeholder="Enter first value" 
      />
      
      <label htmlFor="value2">Value 2:</label>
      <input 
        type="number" 
        id="value2" 
        value={value2} 
        onChange={handleValue2Change} 
        placeholder="Enter second value" 
      />
      
      <button onClick={calculateSum}>Calculate Sum</button>
      
      <h2>Sum: {sum}</h2>
    </div>
  );
}

export default App;