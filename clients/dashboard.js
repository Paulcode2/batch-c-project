const title = document.getElementById("title");
const description = document.getElementById("description");
const incidentForm = document.getElementById("incidentForm");
const incidentContainer = document.getElementById("incidentContainer");
const logoutBtn = document.getElementById("logoutBtn");

// Check if authenticated and authorized

const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first");
  window.location.href = "index.html";
}

// Logout

const logoutUser = () => {
  localStorage.removeItem("token");
  alert("Logged put successfully");
  window.location.href = "index.html";
};

logoutBtn.addEventListener("click", logoutUser);
// Submit/create inicident

// Create incidents
const submitIncident = async (e) => {
  e.preventDefault();

  const incidentTitle = title.value.trim();
  const incidentDescription = description.value.trim();

  if (!incidentTitle || !incidentDescription) {
    alert("Please fill in all fields");
    return;
  }

  try {
    const response = await fetch(`${BASE_URL}/incidents`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: incidentTitle,
        description: incidentDescription,
      }),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      alert(data.message || `Request failed (${response.status})`);
      return;
    }

    alert("Incident reported successfully");
    incidentForm.reset();
  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  }
};
incidentForm.addEventListener("submit", submitIncident);

// Get Incidents

const getIncidents = async () => {
  try {
    const response = await fetch(`${BASE_URL}/incidents`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();

    if (!response.ok) {
      alert(data.message);

      return;
    }
    // console.log(data);
    displayIncidents(data);
  } catch (error) {
    console.log(error);
    alert("Unable to fetch incidents.");
  }
};

// getIncidents();

const displayIncidents = (incidents) => {
  incidentContainer.innerHTML = "";
  if (incidents.length === 0) {
    incidentContainer.innerHTML = `<h3>No incidents found.</h3>`;
    return;
  }

  incidents.forEach((incident) => {
    const card = document.createElement("div");
    card.innerHTML = `
    
    <hr>
    <h2>${incident.title}</h2>
    <p>${incident.description}</p>
    <br/>

    <button>Delete</button>
    <button>Edit</button>
    `;
    incidentContainer.appendChild(card);
  });
};

getIncidents();
