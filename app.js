let buttons = document.querySelectorAll(".second div");
let cards = document.querySelectorAll(".container > div");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    buttons.forEach(b => b.style.color = "white");
    btn.style.color = "greenyellow";

    let category = btn.textContent.toUpperCase();

    cards.forEach(card => {
      let cardCategory = card.querySelector(".headings_notmain").textContent;

      if (category === "ALL" || cardCategory === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

  });
});