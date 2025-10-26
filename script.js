// Function to update the time and date
function updateClock() {
  const clock = document.getElementById("clock");
  const dateDisplay = document.getElementById("date");
  const now = new Date();

  // Time
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12; // Convert 0 to 12
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  clock.innerText = `${hours}:${minutes}:${seconds} ${ampm}`;

  // Date
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const dayName = days[now.getDay()];
  const dayNumber = now.getDate();
  const monthName = months[now.getMonth()];
  const year = now.getFullYear();

  dateDisplay.innerText = `${dayName}, ${dayNumber} ${monthName} ${year}`;
}

// Run the clock every second
setInterval(updateClock, 1000);
updateClock();

