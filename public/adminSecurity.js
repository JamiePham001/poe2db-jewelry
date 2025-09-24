function passwordAlert(button) {
  const userInput = prompt("Enter admin password: ");
  if (!userInput) {
    return false; // User cancelled the prompt
  }

  // Find the form that contains the clicked button, then find the password input in that form
  const form = button.closest("form");
  const passwordInput = form.querySelector('input[name="adminPassword"]');

  if (passwordInput) {
    passwordInput.value = userInput;
    return true;
  }

  return false;
}
