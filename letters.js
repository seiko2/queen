const letters = [
  [
    "When the day has been long",
    "You can put the day down",
    "Queen, if today asked a lot of you, I hope tonight gives you room to breathe. I wish I could make you something warm, sit beside you, and let you decide whether we talk or just enjoy the quiet."
  ],
  [
    "When you catch me staring",
    "You caught me looking",
    "There’s a little smile in this photo that looks like you know exactly what I’m thinking. I’m thinking you look beautiful. I’d probably forget what I was saying if you looked at me like that in person."
  ],
  [
    "When you miss my kiss",
    "Until I see you again",
    "I’d kiss you on the forehead first and see if I could make you smile. For now, I left you a kiss you can open as many times as you like. I hope it makes the distance feel a little smaller."
  ]
];

const dialog = document.querySelector("dialog");
const title = dialog.querySelector("h2");
const note = dialog.querySelector(".note");

for (const button of document.querySelectorAll("[data-note]")) {
  button.addEventListener("click", () => {
    const [, heading, message] = letters[Number(button.dataset.note)];
    title.textContent = heading;
    note.textContent = message;
    dialog.showModal();
  });
}

const kiss = document.querySelector(".kiss");
const hearts = document.querySelector(".hearts");
const status = document.querySelector(".status");
let kissCount = 0;

kiss.addEventListener("click", () => {
  kiss.classList.remove("sending");
  void kiss.offsetWidth;
  kiss.classList.add("sending");
  hearts.replaceChildren();

  for (let index = 0; index < 10; index++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "♥";
    heart.style.setProperty("--x", ((index - 3) * 17) + "px");
    heart.style.setProperty("--y", (-78 - (index % 4) * 22) + "px");
    heart.style.setProperty("--spin", ((index - 4) * 12) + "deg");
    heart.style.setProperty("--size", (17 + (index % 4) * 5) + "px");
    heart.style.setProperty("--delay", (index * 42) + "ms");
    hearts.append(heart);
    setTimeout(() => heart.remove(), 1850);
  }

  kissCount++;
  status.textContent = kissCount === 1 ? "A kiss from Hassan." : "Kisses from Hassan: " + kissCount + ".";
});
