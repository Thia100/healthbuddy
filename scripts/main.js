document.addEventListener("DOMContentLoaded", () => {
  const getStartedBtn = document.getElementById("get-started-btn");
  const introScreen = document.getElementById("intro-screen");
  const mainApp = document.getElementById("main-app");

  if (getStartedBtn) {
    getStartedBtn.addEventListener("click", function () {
      introScreen.style.display = "none";
      mainApp.style.display = "block";
    });
  }
});

const appointmentContainer = document.querySelector("#appointment-container");
const filter = document.querySelector("#filter");


async function loadAppointments() {
  try {
    const response = await fetch("../assets/appointments.json");
    if (!response.ok) throw new Error("File not found");
    const data = await response.json();
    displayAppointments(data);
  } catch (error) {
    console.log("Error loading json", error);
  }
}

// loadAppointments();

const displayAppointments = (appointments) => {
  document.querySelector("#appointment-container").innerHTML = "";
  appointments.forEach((appointment) => {
    let appointmentcard = document.createElement("div");
    appointmentcard.classList.add("appointmentcard");

    
    let appointmenttextwrapper = document.createElement("div");
    appointmenttextwrapper.classList.add("appointmenttextwrapper");

   
    let heading = document.createElement("h3");
    heading.textContent = appointment.heading;

    let date = document.createElement("p");
    date.classList.add("date");
    date.textContent = appointment.date;

    let time = document.createElement("p");
    time.classList.add("time");
    time.textContent = appointment.time;

    let description = document.createElement("h4");
    description.classList.add("description");
    description.textContent = appointment.description;

    let location = document.createElement("p");
    location.classList.add("location");
    location.textContent = appointment.location;

    let category = document.createElement("p");
    category.classList.add("category");
    category.textContent = appointment.category;

   
    appointmenttextwrapper.appendChild(heading);
    appointmenttextwrapper.appendChild(date);
    appointmenttextwrapper.appendChild(time);
    appointmenttextwrapper.appendChild(description);
    appointmenttextwrapper.appendChild(location);

    appointmentcard.appendChild(appointmenttextwrapper);
    appointmentcard.appendChild(category);

   
    appointmentContainer.appendChild(appointmentcard);
  });
}
loadAppointments();







