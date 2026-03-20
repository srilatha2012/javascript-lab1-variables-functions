
function checkEligibility(age, isEmployed) {
  if (age === "" || isEmployed === "") {
    return 'Invalid input';
  } else if (age > 18 && isEmployed) {
    return "This person is eligible";
  } else if (age > 18 && !(isEmployed)) {
    return 'This person is conditionally eligible';
  } else if (age <= 18) {
    return 'This person is not eligible'
  } else {
    return 'Invalid input';
  }
}
let eligibility = checkEligibility(19, false);
console.log(eligibility);