const pwd = document.getElementById("pwd");
const bar = document.getElementById("bar");
const label = document.getElementById("label");
const toggle = document.getElementById("toggle");

// Rule elements
const rules = {
  r1: document.getElementById("r1"),
  r2: document.getElementById("r2"),
  r3: document.getElementById("r3"),
  r4: document.getElementById("r4"),
  r5: document.getElementById("r5"),
};

function setRule(el, ok) {
  if (ok) el.classList.add("ok");
  else el.classList.remove("ok");
}

function scorePassword(p) {
  let score = 0;

  const hasLen = p.length >= 8;
  const hasLower = /[a-z]/.test(p);
  const hasUpper = /[A-Z]/.test(p);
  const hasNum = /[0-9]/.test(p);
  const hasSym = /[^A-Za-z0-9]/.test(p);

  setRule(rules.r1, hasLen);
  setRule(rules.r2, hasLower);
  setRule(rules.r3, hasUpper);
  setRule(rules.r4, hasNum);
  setRule(rules.r5, hasSym);

  score += hasLen ? 25 : 0;
  score += hasLower ? 15 : 0;
  score += hasUpper ? 15 : 0;
  score += hasNum ? 15 : 0;
  score += hasSym ? 20 : 0;

  const kinds = [hasLower, hasUpper, hasNum, hasSym].filter(Boolean).length;
  if (hasLen && kinds >= 3) score += 10;

  return Math.min(score, 100);
}

function strengthWord(score) {
  if (score < 30) return ["Very Weak", "#ff4d4f"];
  if (score < 50) return ["Weak", "#ff9f43"];
  if (score < 70) return ["Medium", "#f1c40f"];
  if (score < 85) return ["Strong", "#2ecc71"];
  return ["Very Strong", "#24a148"];
}

function updateMeter() {
  const p = pwd.value;
  const s = scorePassword(p);
  const [text, color] = strengthWord(s);

  bar.style.width = s + "%";
  bar.style.background = color;
  label.textContent = "Strength: " + text;
  label.style.color = color;
}

pwd.addEventListener("input", updateMeter);

toggle.addEventListener("click", () => {
  if (pwd.type === "password") {
    pwd.type = "text";
    toggle.textContent = "Hide";
  } else {
    pwd.type = "password";
    toggle.textContent = "Show";
  }
});

updateMeter();
