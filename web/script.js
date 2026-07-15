// =========================
// Live Clock
// =========================
const socket = io("http://localhost:5000");
function updateClock() {
  const now = new Date();

  const optionsDate = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  const time = now.toLocaleTimeString();

  const date = now.toLocaleDateString("en-US", optionsDate);

  document.getElementById("clock").innerHTML = `
        <h2>${time}</h2>
        <p>${date}</p>
    `;
}

setInterval(updateClock, 1000);

updateClock();

// =========================
// Greeting
// =========================

function greeting() {
  const hour = new Date().getHours();

  let text = "";

  if (hour < 12) text = "Good Morning";
  else if (hour < 17) text = "Good Afternoon";
  else text = "Good Evening";

  document.getElementById("greeting").innerHTML = `
        ${text}, Lord Icchan
    `;
}

greeting();

// =========================
// Enter Button
// =========================

const services = {
  ai: "https://ai.castleixanor.my.id",

  library: "https://vault.castleixanor.my.id",

  workshop: "https://portainer.castleixanor.my.id",

  gatehouse: "https://npm.castleixanor.my.id",

  watchtower: "https://dns.castleixanor.my.id",

  market: "https://ainsguild.castleixanor.my.id",
};

document.querySelectorAll(".enter").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.target;

    window.open(services[target], "_blank");
  });
});

// =====================
// Mouse Parallax
// =====================

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 40;

  const y = (window.innerHeight / 2 - e.pageY) / 40;

  const bg = document.querySelector(".background");

  if (bg) {
    bg.style.transform = `translate(${x}px,${y}px) scale(1.08)`;
  }
});

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();

    card.style.setProperty("--x", e.clientX - rect.left + "px");

    card.style.setProperty("--y", e.clientY - rect.top + "px");
  });
});

// const text="Knowledge is the strongest weapon.";

// let i=0;

// function typing(){

//     if(i<text.length){

//         document.getElementById("typing").innerHTML+=text.charAt(i);

//         i++;

//         setTimeout(typing,45);

//     }

// }

// typing();

// const cursor=document.querySelector(".cursor");

// document.addEventListener("mousemove",e=>{

// cursor.style.left=e.clientX+"px";

// cursor.style.top=e.clientY+"px";

// });

// const services = {

//     ai: "https://ai.castleixanor.my.id",

//     library: "https://vault.castleixanor.my.id",

//     workshop: "https://workshop.castleixanor.my.id",

//     gatehouse: "https://gatehouse.castleixanor.my.id",

//     watchtower: "https://watchtower.castleixanor.my.id",

//     market: "https://guild.castleixanor.my.id",

// }

socket.on("system:update", (data) => {
  
  document.getElementById("cpu-value").innerText = data.cpu + "%";

  document.getElementById("ram-value").innerText =
    `${data.ramUsed} / ${data.ramTotal} GB`;

  document.getElementById("disk-value").innerText =
    `${data.diskUsed} / ${data.diskTotal} GB`;

  document.getElementById("uptime-value").innerText = formatUptime(data.uptime);

  document.getElementById("docker-value").innerText =
    `${data.dockerRunning} Running`;
    console.log(Object.keys(data));
  console.log(data);
});

function formatUptime(seconds) {
  const days = Math.floor(seconds / 86400);

  const hours = Math.floor((seconds % 86400) / 3600);

  const minutes = Math.floor((seconds % 3600) / 60);

  return `${days}d ${hours}h ${minutes}m`;
}
