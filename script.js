const handleContactFormSubmit = () => {
  const name = document.getElementById("inputName").value.trim();
  const email = document.getElementById("inputEmail").value.trim();
  const message = document.getElementById("inputMessage").value.trim();

  const nameErrorElement = document.getElementById("nameError");
  const emailErrorElement = document.getElementById("emailError");
  const messageErrorElement = document.getElementById("messageError");

  let isInValid = false;

  if (name == "") {
    nameErrorElement.innerText = "Name is required";
    isInValid = true;
  } else {
    nameErrorElement.innerText = "";
  }

  if (email == "") {
    emailErrorElement.innerText = "Email is required";
    isInValid = true;
  } else {
    emailErrorElement.innerText = "";
  }

  if (message == "") {
    messageErrorElement.innerText = "Message is required";
    isInValid = true;
  } else {
    messageErrorElement.innerText = "";
  }

  if (isInValid) {
    return false;
  }

  alert("Form submitted successfully!");

  return false;
};
