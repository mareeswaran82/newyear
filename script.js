// UNGA WhatsApp number inga podunga (91 + 10 digits, space / + venda)
const MY_NUMBER = "918248534618";

const questions = [
  "Ennai first time paathappo enna nenaichinga? Ippo enna nenaikiringa?",
  "En kitta ungaluku romba pudicha gunam enna? Yen?",
  "Namma rendu perum serndhu iruntha marakka mudiyatha oru moment sollunga.",
  "En kitta neenga maathanum nu nenaikura oru vishayam enna?",
  "Neenga kashtathula irukkum bodhu naan eppadi irukanum nu expect pannuvinga?",
  "Enna pathi nenacha udane manasula varra oru vaarthai enna? Yen antha vaarthai?",
  "Ithu varaikum en kitta sollatha oru vishayam ippo sollunga.",
  "Naan eppayaachum ungala hurt panni irukena? Appo enna feel panninga?",
  "Intha 2027 la namma serndhu enna pannanum nu aasai?",
  "Enaku neenga sollanum nu nenaikura New Year message enna?"
];

const quotes = [
  "The universe is quietly arranging good things for you.",
  "Your kindness leaves a light in every room you enter.",
  "Small steps taken daily will carry you to big dreams.",
  "You have a calm strength that makes others feel safe.",
  "What is meant for you is already finding its way.",
  "Your smile is a gift the world is lucky to receive.",
  "Every new sunrise is another chance to begin again.",
  "You are braver than the doubts that visit you.",
  "Your honest heart is your rarest treasure.",
  "Trust your timing; flowers do not bloom in a hurry.",
  "You turn ordinary moments into happy memories.",
  "The stars have saved some magic for your year.",
  "Your patience is planting a beautiful tomorrow.",
  "You listen with your heart, and people feel it.",
  "Dream boldly; you are capable of more than you know.",
  "The energy you give will return to you as joy.",
  "You make the people around you want to be better.",
  "Even slow progress is still progress. Keep going.",
  "Your courage will open doors you never expected.",
  "May peace find you and stay all year long."
];

const $ = id => document.getElementById(id);
const answers = Array(questions.length).fill("");
let userName = "", current = 0;

function show(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === id));
  $("error").textContent = "";
}

function showQuestion() {
  show("quiz");
  $("bar").value = current + 1;
  $("count").textContent = `${current + 1} of ${questions.length}`;
  $("question").textContent = questions[current];
  $("answer").value = answers[current];
  $("nextBtn").textContent = current === questions.length - 1 ? "Submit" : "Next";
}

$("startBtn").onclick = () => {
  userName = $("name").value.trim();
  if (!userName) return $("error").textContent = "Unga name type pannunga.";
  show("rate");
};
$("name").onkeydown = e => { if (e.key === "Enter") $("startBtn").click(); };
$("rating").oninput = () => $("rateValue").textContent = `${$("rating").value} / 10`;
$("rateBtn").onclick = showQuestion;

$("backBtn").onclick = () => {
  answers[current] = $("answer").value;
  if (current === 0) return show("rate");
  current--;
  showQuestion();
};

$("nextBtn").onclick = () => {
  const text = $("answer").value.trim();
  if (!text) return $("error").textContent = "Answer ezhuthitu next pannunga.";
  answers[current] = text;
  if (current < questions.length - 1) { current++; return showQuestion(); }
  show("thanks");
  $("thankName").textContent = `Thank you, ${userName}!`;
  $("quote").textContent = quotes[Math.floor(Math.random() * quotes.length)];
};

$("sendBtn").onclick = () => {
  const number = MY_NUMBER.replace(/\D/g, "");
  if (number.length < 11) return $("error").textContent = "WhatsApp number innum set pannala (JS/script.js).";
  const content = `Name : ${userName}\n\n`
    + questions.map((q, i) => `${i + 1}.${q}\n\nanswer : ${answers[i]}`).join("\n\n")
    + `\n\nRate of our bond : ${$("rating").value}/10`;
  $("status").textContent = "WhatsApp open aagudhu... anga Send button press pannunga.";
  location.href = `https://wa.me/${number}?text=${encodeURIComponent(content)}`;
};

// Looping hearts
for (let i = 0; i < 18; i++) {
  const h = document.createElement("i");
  h.textContent = "❤";
  h.style.cssText = `left:${Math.random() * 100}%;font-size:${12 + Math.random() * 22}px;animation-duration:${7 + Math.random() * 8}s;animation-delay:-${Math.random() * 12}s`;
  $("hearts").append(h);
}

// Looping fireworks
const canvas = $("sky"), ctx = canvas.getContext("2d");
let sparks = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener("resize", resize);
resize();
setInterval(() => {
  if (document.hidden) return;
  const x = Math.random() * canvas.width, y = Math.random() * canvas.height * .6, hue = Math.random() * 360;
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * Math.PI * 2, s = 1 + Math.random() * 2;
    sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, hue });
  }
}, 900);
(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sparks = sparks.filter(p => p.life > 0);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vy += .02; p.life -= .012;
    ctx.fillStyle = `hsla(${p.hue},95%,65%,${Math.max(p.life, 0)})`;
    ctx.fillRect(p.x, p.y, 3, 3);
  }
  requestAnimationFrame(draw);
})();
