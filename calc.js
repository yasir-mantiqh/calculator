function calculator(num1, num2, operator) {
  let result;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;

    case "-":
      result = num1 - num2;
      break;

    case "*":
      result = num1 * num2;
      break;

    case "/":
      if (num2 === 0) {
        console.log("Cannot divide by zero");
         
      }
      result = num1 / num2;
      break;

    default:
      console.log("Invalid operator");
      
  }

  console.log("Result is:", result);
}

// call function
calculator(40 ,10, "+");
calculator(20, 4, "/");