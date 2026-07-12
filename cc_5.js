// Employee Objects
const employees = [
{
    name: "Sofia DiFede",
    hourlyRate: 16,
    hoursWorked: 24
},
{
    name: "Hannah Wells",
    hourlyRate: 18,
    hoursWorked: 50
},
{
    name: "Garrett Graham",
    hourlyRate: 20,
    hoursWorked: 28
},
{
    name: "Dean DiLaurentis",
    hourlyRate: 22,
    hoursWorked: 42
}
];

// Calculate base pay
function calculateBasePay(rate,hours) {
    return rate * Math.min(hours, 40);
}

//Overtime worked
function calculateOvertimePay(rate,hours) {
    if (hours > 40) {
        return (hours - 40) * (rate * 1.5);
    }
    return 0;
}

//Taxes
function calculateTaxes(grossPay) {
    return grossPay * 0.15;
}

//Payroll Process
function processPayroll(employee) {
    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const grossPay = basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay = grossPay - taxes;

return {
    name: employee.name,
    basePay: basePay.toFixed(2),
    overtimePay: overtimePay.toFixed(2),
    grossPay: grossPay.toFixed(2),
    netPay: netPay.toFixed(2),
    };
}

//Run payroll information
employees.forEach((employee, index) => {
  const payroll = processPayroll(employee);
  console.log(`${index + 1}. ${payroll.name}`);
    console.log(`   Base Pay:     $${payroll.basePay}`);
    console.log(`   Overtime Pay: $${payroll.overtimePay}`);
    console.log(`   Gross Pay:    $${payroll.grossPay}`);
    console.log(`   Net Pay:      $${payroll.netPay}`);
    });
