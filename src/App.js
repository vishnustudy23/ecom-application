import React, { useState } from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Financial Calculators</h1>
      <EMI />
      <Interest />
      <SIP />
    </div>
  );
}

function EMI() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [emi, setEmi] = useState(null);

  const calculateEMI = () => {
    const P = parseFloat(principal);
    const annualRate = parseFloat(rate) / 100;
    const monthlyRate = annualRate / 12;
    const N = parseFloat(tenure) * 12;

    if (P > 0 && monthlyRate > 0 && N > 0) {
      const emiValue = P * monthlyRate * Math.pow(1 + monthlyRate, N) / (Math.pow(1 + monthlyRate, N) - 1);
      setEmi(emiValue.toFixed(2));
    } else {
      setEmi('Invalid input');
    }
  };

  return (
    <div className="calculator">
      <h2>EMI Calculator</h2>
      <input type="number" placeholder="Principal Amount" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
      <input type="number" placeholder="Annual Interest Rate (%)" value={rate} onChange={(e) => setRate(e.target.value)} />
      <input type="number" placeholder="Tenure (Years)" value={tenure} onChange={(e) => setTenure(e.target.value)} />
      <button onClick={calculateEMI}>Calculate EMI</button>
      {emi && <p>Monthly EMI: ₹{emi}</p>}
    </div>
  );
}

function Interest() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [simpleInterest, setSimpleInterest] = useState(null);
  const [compoundInterest, setCompoundInterest] = useState(null);

  const calculateInterest = () => {
    const P = parseFloat(principal);
    const R = parseFloat(rate) / 100;
    const T = parseFloat(time);

    if (P > 0 && R > 0 && T > 0) {
      const si = P * R * T;
      setSimpleInterest(si.toFixed(2));

      const ci = P * Math.pow(1 + R, T) - P;
      setCompoundInterest(ci.toFixed(2));
    } else {
      setSimpleInterest('Invalid input');
      setCompoundInterest('Invalid input');
    }
  };

  return (
    <div className="calculator">
      <h2>Interest Calculator</h2>
      <input type="number" placeholder="Principal Amount" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
      <input type="number" placeholder="Annual Interest Rate (%)" value={rate} onChange={(e) => setRate(e.target.value)} />
      <input type="number" placeholder="Time (Years)" value={time} onChange={(e) => setTime(e.target.value)} />
      <button onClick={calculateInterest}>Calculate Interest</button>
      {simpleInterest && <p>Simple Interest: ₹{simpleInterest}</p>}
      {compoundInterest && <p>Compound Interest: ₹{compoundInterest}</p>}
    </div>
  );
}

function SIP() {
  const [monthlyInvestment, setMonthlyInvestment] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [futureValue, setFutureValue] = useState(null);

  const calculateSIP = () => {
    const PMT = parseFloat(monthlyInvestment);
    const annualRate = parseFloat(rate) / 100;
    const monthlyRate = annualRate / 12;
    const N = parseFloat(tenure) * 12;

    if (PMT > 0 && monthlyRate > 0 && N > 0) {
      const fv = PMT * (Math.pow(1 + monthlyRate, N) - 1) / monthlyRate;
      setFutureValue(fv.toFixed(2));
    } else {
      setFutureValue('Invalid input');
    }
  };

  return (
    <div className="calculator">
      <h2>SIP Calculator</h2>
      <input type="number" placeholder="Monthly Investment" value={monthlyInvestment} onChange={(e) => setMonthlyInvestment(e.target.value)} />
      <input type="number" placeholder="Annual Return Rate (%)" value={rate} onChange={(e) => setRate(e.target.value)} />
      <input type="number" placeholder="Tenure (Years)" value={tenure} onChange={(e) => setTenure(e.target.value)} />
      <button onClick={calculateSIP}>Calculate Future Value</button>
      {futureValue && <p>Future Value: ₹{futureValue}</p>}
    </div>
  );
}

export default App;
