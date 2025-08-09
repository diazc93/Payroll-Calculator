import React, { useState } from 'react';

export default function PayrollCalculator() {
  const [hoursWorked, setHoursWorked] = useState('');

  const stateTaxRate = 3.0; // Indiana state tax rate
  const countyTaxRate = 2.02; // Marion County tax rate
  const overtimeRate = 1.5;
  const hourlyRate = 20.50; // Fixed hourly rate

  const hours = parseFloat(hoursWorked) || 0;
  const rate = hourlyRate;

  const regularHours = Math.min(hours, 40);
  const overtimeHours = Math.max(0, hours - 40);
  const grossPay = (regularHours * rate) + (overtimeHours * rate * overtimeRate);

  const ficaSS = grossPay * 0.062;
  const ficaMed = grossPay * 0.0145;
  const stateWithholding = grossPay * (stateTaxRate / 100);
  const countyWithholding = grossPay * (countyTaxRate / 100);

  const netPay = grossPay - ficaSS - ficaMed - stateWithholding - countyWithholding;

  return (
    <div className="max-w-md mx-auto p-8 bg-gray-900 text-white rounded-xl shadow-lg space-y-6 font-sans">
      <h1 className="text-3xl font-semibold text-center">Payroll Calculator</h1>

      <div className="flex flex-col">
        <label htmlFor="hours" className="mb-2 text-lg font-medium">Hours Worked</label>
        <input
          id="hours"
          type="number"
          value={hoursWorked}
          onChange={e => setHoursWorked(e.target.value)}
          className="rounded-md border border-gray-700 bg-gray-800 p-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter hours worked"
          min="0"
          step="0.1"
          style={{
            MozAppearance: 'textfield',
            WebkitAppearance: 'none',
            appearance: 'textfield',
          }}
        />
      </div>

      <p className="text-lg">Hourly Rate: <span className="font-semibold">${hourlyRate.toFixed(2)}</span></p>

      <hr className="border-gray-700" />

      <div className="space-y-2 text-lg">
        <p>Gross Pay: <span className="font-semibold">${grossPay.toFixed(2)}</span></p>
        <p>Social Security: <span className="font-semibold">${ficaSS.toFixed(2)}</span></p>
        <p>Medicare: <span className="font-semibold">${ficaMed.toFixed(2)}</span></p>
        <p>State Withholding: <span className="font-semibold">${stateWithholding.toFixed(2)}</span></p>
        <p>County Withholding: <span className="font-semibold">${countyWithholding.toFixed(2)}</span></p>
      </div>

      <p className="text-2xl font-bold text-center">Net Pay: <span>${netPay.toFixed(2)}</span></p>
    </div>
  );
}