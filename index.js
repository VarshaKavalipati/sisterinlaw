function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "Jaanu" && pass === "vadina") {
    window.location.href = "home.html";
  } else {
    document.getElementById("error").innerText =
      "Oops! Only special people know the secret 😉";
  }
}
const music = document.getElementById("bg-music");

function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

