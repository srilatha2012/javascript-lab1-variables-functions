
function checkEligibility(age, isEmployed) {
  //check for null or undefined
  if(age == null || isEmployed ==null) {
    return 'Invalid input.';
  }
  //check data types
  if (typeof age !== 'number' || Number.isNaN(age) || typeof isEmployed !== "boolean") {
    return 'Invalid input.';
  }  
  if (age > 18 && isEmployed) {
    return "This person is eligible";
  } else if (age > 18 && !isEmployed) {
    return 'This person is conditionally eligible';
  } else {
    return 'This person is not eligible';
  }
}
let eligibility = checkEligibility(19, false);
console.log(eligibility);