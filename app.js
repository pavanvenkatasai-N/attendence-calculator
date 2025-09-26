const percentageSelect = document.getElementById("percentage");
const presentInput = document.getElementById("present-input");
const totalInput = document.getElementById("total-input");
const btn = document.getElementById("btn");
const outputDiv = document.getElementById("output-div");
const celebrationSound = document.getElementById("celebration-sound");
const rainCanvas = document.getElementById("rainCanvas");

// Sad sound
const sadSound = new Audio("https://www.soundjay.com/misc/sad-trombone-01.mp3");

// Rain animation setup
let rainCtx = rainCanvas.getContext("2d");
rainCanvas.width = window.innerWidth;
rainCanvas.height = window.innerHeight;

let rainDrops = [];
for (let i = 0; i < 300; i++) {
  rainDrops.push({
    x: Math.random() * rainCanvas.width,
    y: Math.random() * rainCanvas.height,
    length: Math.random() * 20 + 10,
    speed: Math.random() * 5 + 2
  });
}

function drawRain() {
  rainCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
  rainCtx.strokeStyle = "rgba(174,194,224,0.5)";
  rainCtx.lineWidth = 1;
  rainCtx.beginPath();
  for (let drop of rainDrops) {
    rainCtx.moveTo(drop.x, drop.y);
    rainCtx.lineTo(drop.x, drop.y + drop.length);
    drop.y += drop.speed;
    if (drop.y > rainCanvas.height) {
      drop.y = -drop.length;
      drop.x = Math.random() * rainCanvas.width;
    }
  }
  rainCtx.stroke();
  requestAnimationFrame(drawRain);
}

btn.addEventListener("click", () => {
  let present = parseInt(presentInput.value);
  let total = parseInt(totalInput.value);
  let percentage = parseInt(percentageSelect.value);

  document.body.classList.remove("motivation-bg");
  rainCanvas.style.display = "none";

  if (isNaN(present) || isNaN(total) || isNaN(percentage)) {
    return (outputDiv.innerText = "Proper values please ¯\\_(ツ)_/¯");
  }

  if (present < 0 || total <= 0 || present > total) {
    return (outputDiv.innerText = "Proper values please ¯\\_(ツ)_/¯");
  }

  if (present / total >= percentage / 100) {
    const classesAvailableToBunk = classesToBunk(present, total, percentage);
    outputDiv.innerHTML = classesToBunkText(classesAvailableToBunk, present, total);
    showHappyAnimation();
  } else {
    const attendanceNeeded = reqAttendance(present, total, percentage);
    outputDiv.innerHTML = classesToAttendText(attendanceNeeded, present, total, percentage);
    showMotivationAnimation();
  }
});

const reqAttendance = (present, total, percentage) => {
  return Math.ceil((percentage * total - 100 * present) / (100 - percentage));
};

const classesToBunk = (present, total, percentage) => {
  return Math.floor((100 * present - percentage * total) / percentage);
};

const classesToBunkText = (classesAvailableToBunk, present, total) =>
  `You can bunk for <strong>${classesAvailableToBunk}</strong> more classes.<br>Current Attendance: <strong>${present}/${total}</strong> -> <strong>${(
    (present / total) * 100
  ).toFixed(2)}%</strong><br>Attendance Then: <strong>${present}/${
    classesAvailableToBunk + total
  }</strong> -> <strong>${(
    (present / (classesAvailableToBunk + total)) * 100
  ).toFixed(2)}%</strong>`;

const classesToAttendText = (attendanceNeeded, present, total, percentage) =>
  `You need to attend <strong>${attendanceNeeded}</strong> more classes to attain ${percentage}% attendance<br>Current Attendance: <strong>${present}/${total}</strong> ->  <strong>${(
    (present / total) * 100
  ).toFixed(2)}%</strong><br>Attendance Required: <strong>${
    attendanceNeeded + present
  }/${attendanceNeeded + total}</strong> -> <strong>${(
    ((attendanceNeeded + present) / (attendanceNeeded + total)) * 100
  ).toFixed(2)}%</strong>`;

function showHappyAnimation() {
  celebrationSound.play();
  outputDiv.innerHTML += `<div class="happy-message">🎉 Congrats! Keep it up! 🎉</div>`;
}

function showMotivationAnimation() {
  sadSound.play();
  outputDiv.innerHTML += `<div class="motivation-message">💪 Keep going! You can reach 75%! 💪</div>`;
  document.body.classList.add("motivation-bg");
  rainCanvas.style.display = "block";
  drawRain();
}
