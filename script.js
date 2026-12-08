

const cities = [
  { name: "Austin", state: "Texas", month: "This month", color: "#F4B631", image: "images/austin.jpg", items: [
    ["Slow Bean Roasters", "Small-batch coffee, medium roast"],
    ["Cedar & Clay", "Hand-thrown ceramic mug"],
    ["Southside Salsa Co.", "Smoky roasted tomato salsa"],
    ["Pecan Row Bakery", "Pecan shortbread tin"]
  ]},
  { name: "Savannah", state: "Georgia", month: "Next month", color: "#8FC9B9", image: "images/savannah.jpg", items: [
    ["Lowcountry Preserves", "Peach and thyme jam"],
    ["Oak Lane Candle Works", "Magnolia soy candle"],
    ["Marsh Hen Mill", "Stone-ground grits"]
  ]},
  { name: "Portland", state: "Maine", month: "Coming soon", color: "#9DB8E8", image: "images/Portland.jpg", items: [
    ["Harbor Light Salt Co.", "Sea salt with seaweed flakes"],
    ["Fog Bell Press", "Letterpress postcard set"],
    ["Tidewater Tea", "Blueberry black tea"],
    ["Knotwork Goods", "Hand-knotted coaster pair"]
  ]},
  { name: "Albuquerque", state: "New Mexico", month: "Coming soon", color: "#F0A38E", image: "images/Albuquerque.jpg", items: [
    ["Sandia Spice House", "Red chile blend"],
    ["Turquoise Door Studio", "Hand-stamped leather keychain"],
    ["High Desert Honey", "Wildflower honey"]
  ]},
  { name: "Detroit", state: "Michigan", month: "Coming soon", color: "#C7B3E8", image: "images/detroit.jpg", items: [
    ["Eastern Market Pickles", "Dill pickle spears"],
    ["Motor Row Mills", "Reclaimed wood bottle opener"],
    ["Riverfront Chocolate", "Sea salt dark chocolate bar"]
  ]},
  { name: "Charleston", state: "South Carolina", month: "Coming soon", color: "#A9D88E", image: "images/Charleston.jpg", items: [
    ["Palmetto Pantry", "Benne wafer crackers"],
    ["Rainbow Row Prints", "Illustrated tea towel"],
    ["Harbor Bitters", "Citrus cocktail bitters"]
  ]}
];

const list = document.getElementById("stampList");
const panel = document.getElementById("boxPanel");
const noResults = document.getElementById("noResults");

// Create the city cards
cities.forEach((city, i) => {
  const li = document.createElement("li");

  li.innerHTML = `
    <button class="stamp" type="button" aria-pressed="false" data-i="${i}">
    <img class="city-photo" src="${city.image}" alt="${city.name}, ${city.state}">
      <div class="swatch" style="background: ${city.color}" aria-hidden="true"></div>
      <span class="state">${city.state}</span>
      <h3>${city.name}</h3>
      <span class="month">${city.month}</span>
    </button>
  `;

  li.dataset.search = (city.name + " " + city.state).toLowerCase();
  list.appendChild(li);
});

// Show what's inside a city's box
function showCity(i) {
  const city = cities[i];

  document.querySelectorAll(".stamp").forEach(button => {
    button.setAttribute(
      "aria-pressed",
      button.dataset.i === String(i) ? "true" : "false"
    );
  });

  panel.innerHTML = `
    <h3>Inside the ${city.name} box</h3>
    <p>Items from ${city.name}, ${city.state}. Each one comes with a card about the maker.</p>
    <ul class="items">
      ${city.items.map(item => `<li><strong>${item[0]}</strong><span>${item[1]}</span></li>`).join("")}
    </ul>
  `;
}

list.addEventListener("click", e => {
  const button = e.target.closest(".stamp");
  if (button) showCity(button.dataset.i);
});

showCity(0);

// Search cities
document.getElementById("citySearch").addEventListener("input", e => {
  const term = e.target.value.trim().toLowerCase();
  let shown = 0;

  list.querySelectorAll("li").forEach(li => {
    const match = li.dataset.search.includes(term);
    li.style.display = match ? "" : "none";
    if (match) shown++;
  });

  noResults.style.display = shown ? "none" : "block";
});

// Pricing toggle
document.querySelectorAll(".toggle button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".toggle button").forEach(b => {
      b.setAttribute("aria-pressed", "false");
    });

    button.setAttribute("aria-pressed", "true");

    const discount = button.dataset.term === "3" ? 0.9 : 1;

    document.querySelectorAll("[data-base]").forEach(el => {
      const price = Number(el.dataset.base) * discount;
      el.textContent = "$" + price.toFixed(2);
    });
  });
});

// Plan buttons
document.querySelectorAll("[data-plan]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById("plan").value = button.dataset.plan;
  });
});

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

menu.addEventListener("click", e => {
  if (e.target.tagName === "A") {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// Sign-up form
const form = document.getElementById("joinForm");
const status = document.getElementById("status");

form.addEventListener("submit", e => {
  e.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const planSelect = document.getElementById("plan");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  document.getElementById("nameErr").textContent =
    name ? "" : "Enter your full name.";

  document.getElementById("emailErr").textContent =
    emailOk ? "" : "Enter an email like name@example.com.";

  if (!name) return nameInput.focus();
  if (!emailOk) return emailInput.focus();

  status.style.display = "block";
  status.textContent = `Thanks, ${name.split(" ")[0]}! Your ${planSelect.value} box is reserved. Check ${email} for next steps.`;

  form.reset();
});
