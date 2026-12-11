const registerForm = document.getElementById("registerForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const email = document.getElementById("email");

// submit
const registerUser = async (e) => {
  e.preventDefault();

  if (
    username.value.trim() === "" ||
    email.value.trim() === "" ||
    password.value.trim() === ""
  ) {
    alert("Please fill in all fields");
    return;
  }

  const user = {
    username: username.value,
    email: email.value,
    password: password.value,
  };

  try {
    const response = await fetch(`${BASE_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(user),
    });
    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }
    alert("Registration successful");
    registerForm.reset();
  } catch (error) {
    console.log(error);
    alert("Unabale to connect to the server.");
  }
};

registerForm.addEventListener("submit", registerUser);
