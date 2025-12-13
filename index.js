const bg = $("#particles-js");

// changer la couleur du background
$(document).on("keydown", function () {
  $(bg).css("background-color", getRandomColor);
});

// jouer le morceau
$(".img").on("click", function () {
  // PREMIÈRE ACTION
  const name = $(this).attr("id");
  if (name) {
    const initiale = name.charAt(0).toUpperCase();
    const nameCapitalized = initiale + name.slice(1);
    $("#titre").text(nameCapitalized);
  } else {
    $("#titre").text(""); // Si l'ID est vide, on vide le titre
  }

  // DEUXIÈME ACTION
  $(this).toggleClass("flash");

  // TROISIÈME ACTION
  const music = name + ".mp3";
  playMusic(music);
});

// saisir le nom de l'artiste pour jouer le morceau
$("#btn").click(function () {
  const artiste = $("#input").val();
  const music = artiste + ".mp3";
  playMusic(music);
});

// fonction pour jouer le morceau
function playMusic(morceau) {
  const audio = new Audio(morceau);
  audio.play();
}

// fonction pour créer aléatoirement une couleur
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color = color + letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
