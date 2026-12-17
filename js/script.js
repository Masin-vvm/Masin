// ========= 1. YOUR DETAILS: edit this part =========
const links = { github: "", linkedin: "" }; // paste your profile URLs

const skills = {
  "Programming": "C, Python, Java, JavaScript",
  "Web development": "HTML, CSS, JavaScript",
  "CS fundamentals": "Data Structures and Algorithms, OOP, DBMS, Computer Networks, Operating Systems",
  "Tools": "Git and GitHub, VS Code, MySQL, Linux basics"
};

// [category, title, description, date, proof image path, link]
const achievements = [
  ["Academic", "Sample: semester result", "Add your grade, subject rank or department recognition.", "[Academic year]", "", ""],
  ["Programming", "Sample: coding problems", "Add the number you solved on HackerRank or a contest you entered.", "[Date]", "", ""],
  ["Project", "Sample: first project completed", "Say what you built and what you learned.", "[Date]", "", ""],
  ["Events", "Sample: hackathon or workshop", "Add the event name and your part in it.", "[Date]", "", ""],
  ["Learning", "Sample: online course", "Add the NPTEL or other course you finished.", "[Date]", "", ""],
  ["Leadership", "Sample: volunteering", "Describe an event or peer session you helped run.", "[Date]", "", ""]
];

// [title, description, technologies, github URL, demo URL, image path]
const projects = [
  ["Portfolio Website", "A responsive site about my learning journey.", "HTML, CSS, JavaScript"],
  ["Simple Calculator", "Basic arithmetic with a clean keypad.", "HTML, CSS, JavaScript"],
  ["Student Record System", "Add, search and update student records.", "Python"],
  ["To-Do List", "Add, complete and delete daily tasks.", "JavaScript"],
  ["Library Management", "Track books, members and returns.", "Python, MySQL"],
  ["Number Guessing Game", "Guess a random number using hints.", "Python"],
  ["Tic-Tac-Toe", "A two-player browser game.", "HTML, CSS, JavaScript"]
];

// [title, issuer, date, image path]
const certificates = ["Programming", "Python", "Web development", "Database", "Technical workshop", "Online course completion"]
  .map(name => [name + " certificate (sample)", "[Issuing organization]", "[Completion date]", ""]);

// [activity, detail]
const activities = ["College workshop", "Technical seminar", "Coding bootcamp", "Hackathon", "Department activity", "Tech fest", "Volunteering", "Peer-learning session"]
  .map(name => [name, "Sample: add event name, date and your role, or delete this."]);

// ========= 2. BUILD THE PAGE =========
const $ = id => document.getElementById(id);

// Makes a simple placeholder picture with a label
function placeholder(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><rect width="100%" height="100%" fill="#7DE2F2"/><text x="200" y="115" text-anchor="middle" font-size="20" fill="#1a1a1a">${label}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
const picture = (path, label) => `<img src="${path || placeholder(label)}" alt="${label}">`;

$("photo").src = placeholder("Your photo");

$("skillGrid").innerHTML = Object.entries(skills).map(([group, list]) =>
  `<article class="card"><h3>${group}</h3><p>${list}</p><small>Beginner, still developing</small></article>`).join("");

function showAchievements(filter) {
  $("achievementGrid").innerHTML = achievements
    .filter(a => filter === "All" || a[0] === filter)
    .map(([cat, title, text, date, img, link]) =>
      `<article class="card">${picture(img, "Proof placeholder")}<small>${cat}, ${date}</small><h3>${title}</h3><p>${text}</p>
      <a class="link" href="${link || "#"}" target="_blank">View proof</a></article>`).join("");
}
["All", ...achievements.map(a => a[0])].forEach((name, i, all) => {
  if (all.indexOf(name) !== i) return; // skip repeats
  const button = document.createElement("button");
  button.className = i ? "btn" : "btn on";
  button.textContent = name;
  button.onclick = () => {
    document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("on", b === button));
    showAchievements(name);
  };
  $("filters").appendChild(button);
});
showAchievements("All");

$("projectGrid").innerHTML = projects.map(([title, text, tech, code, demo, img]) =>
  `<article class="card">${picture(img, "Project preview")}<h3>${title}</h3><p>${text}</p><small>${tech}</small>
  <div class="row"><a class="btn link" href="${code || "#"}" target="_blank">GitHub</a>
  <a class="btn alt link" href="${demo || "#"}" target="_blank">Live demo</a></div></article>`).join("");

$("certGrid").innerHTML = certificates.map(([title, org, date], i) =>
  `<article class="card"><h3>${title}</h3><p>${org}</p><small>${date}</small>
  <button class="btn view" data-i="${i}">View certificate</button></article>`).join("");

$("activityList").innerHTML = activities.map(([name, detail]) => `<li><h3>${name}</h3><p>${detail}</p></li>`).join("");

document.querySelectorAll("[data-profile]").forEach(a => {
  a.href = links[a.dataset.profile] || "#";
  a.target = "_blank";
  a.classList.add("link");
});

// ========= 3. INTERACTIONS =========
function toast(message) {
  $("toast").textContent = message;
  $("toast").style.display = "block";
  setTimeout(() => $("toast").style.display = "none", 2500);
}

document.addEventListener("click", e => {
  // Empty links show a helpful message
  const link = e.target.closest(".link");
  if (link && link.getAttribute("href") === "#") {
    e.preventDefault();
    toast("Add this link in js/script.js");
  }
  // Certificate preview
  const view = e.target.closest(".view");
  if (view) {
    const [title, , , img] = certificates[view.dataset.i];
    $("previewTitle").textContent = title;
    $("previewImg").src = img || placeholder("Certificate image");
    $("previewImg").alt = title;
    $("preview").showModal();
  }
});

// Resume: downloads a text draft. To use a PDF, see the instructions.
$("resumeBtn").onclick = () => {
  const text = "Masin VVM\nBCA 1st-Year Student, Jain University\nmasinvvm@gmail.com\n\nAdd your skills, projects and achievements here.";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  a.download = "Masin-resume.txt";
  a.click();
};

// Mobile menu
$("menuBtn").onclick = () => $("menuBtn").setAttribute("aria-expanded", $("menu").classList.toggle("open"));
document.querySelectorAll("#menu a").forEach(a => a.onclick = () => {
  $("menu").classList.remove("open");
  $("menuBtn").setAttribute("aria-expanded", false);
});

// Dark / light mode
$("themeBtn").onclick = () => document.body.classList.toggle("dark");

// Active nav link and back-to-top button
window.addEventListener("scroll", () => {
  let current = "home";
  document.querySelectorAll("section").forEach(s => {
    if (s.getBoundingClientRect().top < 150) current = s.id;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("topBtn").style.display = window.scrollY > 500 ? "block" : "none";
});
$("topBtn").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Scroll reveal
document.documentElement.classList.add("js");
const observer = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) en.target.classList.add("show");
}), { threshold: 0.05 });
document.querySelectorAll(".reveal").forEach(s => observer.observe(s));

// Typing animation
const words = ["learning to code.", "building projects.", "exploring UI/UX."];
let word = 0, letters = 0, step = 1;
function type() {
  $("typed").textContent = words[word].slice(0, letters);
  if (letters === words[word].length) step = -1;
  if (letters === 0 && step === -1) { step = 1; word = (word + 1) % words.length; }
  letters += step;
  setTimeout(type, letters > words[word].length - 1 ? 900 : 90);
}
type();

// Contact form validation (no server, so it opens your email app)
$("form").onsubmit = e => {
  e.preventDefault();
  const fields = [...$("form").querySelectorAll("input, textarea")];
  fields.forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle("invalid", bad);
  });
  if (fields.some(f => f.classList.contains("invalid"))) {
    $("formStatus").textContent = "Fill in the highlighted fields with valid details.";
    return;
  }
  const [name, email, subject, message] = fields.map(f => encodeURIComponent(f.value));
  location.href = `mailto:masinvvm@gmail.com?subject=${subject}&body=${message}%0A%0AFrom: ${name} (${email})`;
  $("formStatus").textContent = "Your email app should open. Press send there.";
};

// ========= 4. MINI GAMES =========
// Tic-Tac-Toe for two players
const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let player, over;
function newBoard() {
  player = "X";
  over = false;
  $("board").innerHTML = "";
  $("tttStatus").textContent = "Player X's turn";
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("button");
    cell.setAttribute("aria-label", "Square " + (i + 1));
    cell.onclick = () => play(cell);
    $("board").appendChild(cell);
  }
}
function play(cell) {
  if (over || cell.textContent) return;
  cell.textContent = player;
  cell.setAttribute("aria-label", cell.getAttribute("aria-label") + ": " + player);
  const marks = [...$("board").children].map(c => c.textContent);
  if (wins.some(line => line.every(i => marks[i] === player))) {
    over = true;
    $("tttStatus").textContent = "Player " + player + " wins!";
  } else if (marks.every(m => m)) {
    over = true;
    $("tttStatus").textContent = "It's a draw!";
  } else {
    player = player === "X" ? "O" : "X";
    $("tttStatus").textContent = "Player " + player + "'s turn";
  }
}
$("tttReset").onclick = newBoard;
newBoard();

// Bug Squash: hit the bugs, spare the working code
const holes = [];
let bugScore, timeLeft, bugTimer, best = 0, running = false;
for (let i = 0; i < 9; i++) {
  const hole = document.createElement("button");
  hole.setAttribute("aria-label", "Empty");
  hole.onclick = () => {
    if (!running || !hole.textContent) return;
    bugScore = hole.textContent === "🐛" ? bugScore + 1 : Math.max(0, bugScore - 2);
    hole.textContent = hole.textContent === "🐛" ? "💥" : "❌";
    showBugScore();
  };
  holes.push(hole);
  $("bugBoard").appendChild(hole);
}
function showBugScore() {
  $("bugStatus").textContent = `Score: ${bugScore} | Time: ${Math.ceil(timeLeft)}s | Best: ${best}`;
}
function popUp() {
  holes.forEach(h => { h.textContent = ""; h.setAttribute("aria-label", "Empty"); });
  timeLeft -= bugTimer / 1000;
  if (timeLeft <= 0) {
    running = false;
    best = Math.max(best, bugScore);
    $("bugStatus").textContent = `Time's up! You scored ${bugScore}. Best: ${best}`;
    $("bugStart").disabled = false;
    return;
  }
  const hole = holes[Math.floor(Math.random() * 9)];
  const isBug = Math.random() < 0.75;
  hole.textContent = isBug ? "🐛" : "✅";
  hole.setAttribute("aria-label", isBug ? "Bug" : "Working code");
  showBugScore();
  bugTimer = Math.max(500, 1000 - bugScore * 25); // faster as you score
  setTimeout(popUp, bugTimer);
}
$("bugStart").onclick = () => {
  bugScore = 0; timeLeft = 30; bugTimer = 0; running = true;
  $("bugStart").disabled = true;
  popUp();
};

// Road dodge: 3 lanes, avoid the traffic
const pen = $("race").getContext("2d");
let ride = "car", lane = 1, traffic = [], score = 0, timer = null;

// Comic vehicle seen from above, centred on (x, y)
function box(x, y, w, h, color) {
  pen.fillStyle = color;
  pen.strokeStyle = "#fff";
  pen.lineWidth = 2;
  pen.beginPath();
  pen.roundRect(x, y, w, h, 6);
  pen.fill();
  pen.stroke();
}
function vehicle(type, x, y, color) {
  if (type === "car") {
    [-25, 17].forEach(dx => [-24, 10].forEach(dy => box(x + dx, y + dy, 8, 15, "#111")));
    box(x - 20, y - 30, 40, 62, color);
    box(x - 14, y - 14, 28, 14, "#BDE7FF");
  } else {
    [-34, 14].forEach(dy => box(x - 6, y + dy, 12, 20, "#111"));
    box(x - 11, y - 18, 22, 38, color);
    box(x - 18, y - 19, 36, 6, "#111"); // handlebar
    box(x - 10, y - 6, 20, 20, "#FFD600"); // helmet
  }
}

function draw() {
  pen.clearRect(0, 0, 240, 320);
  pen.fillStyle = "#FFD600"; // moving lane lines
  [80, 160].forEach(x => {
    for (let y = (score * 6) % 40 - 40; y < 320; y += 40) pen.fillRect(x - 2, y, 4, 20);
  });
  vehicle(ride, lane * 80 + 40, 285, "#C8102E");
  traffic.forEach(t => vehicle("car", t.lane * 80 + 40, t.y, "#0B57D0"));
}

function tick() {
  score++;
  const speed = 5 + Math.floor(score / 200); // gets faster
  traffic.forEach(t => t.y += speed);
  traffic = traffic.filter(t => t.y < 370);
  if (score % 30 === 0) traffic.push({ lane: Math.floor(Math.random() * 3), y: 0 });
  draw();
  $("raceStatus").textContent = "Score: " + Math.floor(score / 10);
  if (traffic.some(t => t.lane === lane && t.y > 225 && t.y < 345)) {
    clearInterval(timer);
    timer = null;
    $("raceStatus").textContent = `Crash! Score: ${Math.floor(score / 10)}. Pick a ride to retry.`;
  }
}

document.querySelectorAll("[data-ride]").forEach(button => button.onclick = () => {
  clearInterval(timer);
  ride = button.dataset.ride;
  lane = 1; traffic = []; score = 0;
  timer = setInterval(tick, 30);
  button.blur();
});

function steer(move) {
  lane = Math.max(0, Math.min(2, lane + move));
  if (timer) draw();
}
$("leftBtn").onclick = () => steer(-1);
$("rightBtn").onclick = () => steer(1);
document.addEventListener("keydown", e => {
  if (!timer || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  e.preventDefault();
  steer(e.key === "ArrowLeft" ? -1 : 1);
});
draw();

// ========= 5. COMIC VEHICLES ON THE ROAD (side view, facing left) =========
const ink = 'stroke="#111" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const wheel = x => `<g class="wheel"><circle cx="${x}" cy="45" r="10" fill="#fff" stroke="#111" stroke-width="5"/><path d="M${x - 8} 45h16M${x} 37v16" ${ink}/></g>`;
const car = color => `<path d="M4 44V30l18-4 12-16h32l12 16 9 4v14z" fill="${color}" ${ink}/><path d="M30 26l9-11h10v11zM55 15h9l8 11H55z" fill="#BDE7FF" ${ink}/>`;
const shapes = [
  car("#C8102E") + wheel(23) + wheel(68),
  `<path d="M22 45l12-18h28l10 18M34 27l-8-9h-8" fill="none" ${ink}/><path d="M32 30h34l-10 12H40z" fill="#0B57D0" ${ink}/><circle cx="48" cy="6" r="9" fill="#FFD600" ${ink}/><path d="M48 16l8 12-14 4M50 18l-20 4" fill="none" ${ink}/>` + wheel(20) + wheel(72),
  car("#FFD600") + `<rect x="38" y="1" width="22" height="9" rx="3" fill="#fff" ${ink}/>` + wheel(23) + wheel(68),
  `<path d="M22 45l16-20h26l8 20H46L38 25l-4-10M28 15h12M64 25l-4-8h8" fill="none" ${ink}/>` + wheel(22) + wheel(72)
];
document.querySelectorAll(".road b").forEach((b, i) => {
  b.innerHTML = `<svg viewBox="0 0 90 57">${shapes[i % shapes.length]}</svg>`;
});

// ========= 6. MASCOT (replaces the photo placeholder) =========
const mascot = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
<rect width="300" height="300" fill="#FFD600"/>
<g stroke="#111" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
<path d="M62 130C62 20 238 20 238 130" fill="none"/>
<rect x="60" y="70" width="180" height="140" rx="22" fill="#fff"/>
<rect x="80" y="90" width="140" height="100" rx="10" fill="#0B57D0"/>
<rect x="40" y="115" width="30" height="60" rx="14" fill="#C8102E"/>
<rect x="230" y="115" width="30" height="60" rx="14" fill="#C8102E"/>
<path d="M130 210l-8 25h56l-8-25" fill="#fff"/>
<rect x="70" y="235" width="160" height="30" rx="8" fill="#C8102E"/>
<g fill="none" stroke="#fff"><path d="M108 130q12-16 24 0"/><path d="M168 126h22"/><path d="M118 155q32 32 64 0"/></g>
</g>
<text x="150" y="292" text-anchor="middle" font-family="monospace" font-size="20" font-weight="bold" fill="#111">while(alive) code();</text>
</svg>`;
$("photo").src = "data:image/svg+xml," + encodeURIComponent(mascot);
$("photo").alt = "Cartoon computer mascot winking and wearing headphones";
