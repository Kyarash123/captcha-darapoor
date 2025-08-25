const canvas = document.getElementById("captchaCanvas");
const ctx = canvas.getContext("2d");
const captchaInput = document.getElementById("captchaInput");
const refreshBtn = document.getElementById("refreshCaptcha");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

let captchaCode = "";

function generateCaptcha() {
  captchaCode = Math.random().toString(36).substring(2, 7).toUpperCase();
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#f2f2f2";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = "30px Arial";
  ctx.fillStyle = "#333";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(captchaCode, canvas.width / 2, canvas.height / 2);

  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = `rgba(0,0,0,${Math.random()})`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.stroke();
  }
}

refreshBtn.addEventListener("click", generateCaptcha);

loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (captchaInput.value.toUpperCase() === captchaCode) {
    if (username === "kyarash" && password === "123456") {
      window.location.href = "../success.html";
    } else {
      message.textContent = "نام کاربری یا رمز اشتباه است (kyarash , 123456)!";
      captchaInput.value = "";
      generateCaptcha();
    }
  } else {
    message.textContent = "کد امنیتی نادرست است!";
    captchaInput.value = "";
    generateCaptcha();
  }
});

generateCaptcha();
