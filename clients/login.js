const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");

const token = localStorage.getItem("token");
if (token) {
  window.location.href = "dashboard.html";
}

const loginUser = async (e) => {
  e.preventDefault();

  if (email.value === "" || password.value === "") {
    alert("Please fill in all fields");
    return;
  }

  const user = {
    email: email.value,
    password: password.value,
  };

  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/JSON",
      },
      body: JSON.stringify(user),
    });
    const data = await response.json();
    if (!response.ok) {
      alert(data.message);
      return;
    }

    localStorage.setItem("token", data.token);
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 2000);
    loginForm.reset();
  } catch (error) {
    console.log(error);
    alert("Unabale to connect to the server.");
  }
};
loginForm.addEventListener("submit", loginUser);
