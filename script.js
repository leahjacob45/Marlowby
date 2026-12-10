

const cities = [

{ 
  name: "Austin",
  state: "Texas",
  month: "This month",
  color: "#F4B631",
  image: "images/austin.jpg",
  items: [
    ["Personalized Cowboy Boots", "Featuring decorative tassels and rhinestones, bringing a touch of classic Texas Western style to your collection.", "images/products/austin-boots.jpg"],
    ["Slow Bean Roasters", "Enjoy the rich flavor of small-batch, medium-roast coffee from Slow Bean Roasters, bringing a taste of Austin's coffee culture to your Marlowby box.", "images/products/austin-coffee.jpg"],
    ["Vinyl Record", "Bring music into your collection with a vinyl record featuring memorable songs from your favorite musicians, adding a classic touch to Austin's creative music scene.", "images/products/austin-vinyl.jpg"]
  ]
},
  { 
  name: "Savannah",
  state: "Georgia",
  month: "Next month",
  color: "#8FC9B9",
  image: "images/savannah.jpg",
  items: [
    ["Lowcountry Preserves", "Made with the sweet flavor of peaches, this Lowcountry-inspired preserve brings a taste of Southern tradition. ", "images/products/savannah-jam.jpg"],
    ["Candle Works", "Inspired by the beauty of the South, these magnolia-scented candles bring a warm, floral fragrance and a touch of Southern charm into your home.", "images/products/savannah-candle.jpg"],
    ["Leather goods", "Discover timeless leather accessories inspired by traditional craftsmanship, adding a practical and stylish piece of Southern character.", "images/products/savannah-leather.jpg"]
  ]
},
  { 
  name: "Portland",
  state: "Maine",
  month: "Coming soon",
  color: "#9DB8E8",
  image: "images/Portland.jpg",
  items: [
    ["Maine sea salt", "Bring the taste of Maine's coastline to your kitchen with sea salt that adds a fresh burst of flavor to your favorite meals and recipes.", "images/products/portland-seasalt.jpg"],
    ["Wild blueberry jam", "Made with the bold, sweet flavor of Maine wild blueberries, this regional favorite brings a taste of New England's blueberry country into your home.", "images/products/portland-blueberry.jpg"],
    ["Sailcloth bags", "Inspired by Maine's maritime heritage, these sailcloth bags give retired sail material a new purpose while offering a durable and practical everyday accessory.", "images/products/portland-sailcloth.jpg"]
  ]
},
{ 
  name: "Albuquerque",
  state: "New Mexico",
  month: "Coming soon",
  color: "#F0A38E",
  image: "images/Albuquerque.jpg",
  items: [
    ["Red Chile powder", "Bring the bold flavors of New Mexico to your kitchen with red chile powder, a regional favorite that adds warmth and authentic Southwestern character to your meals.", "images/products/albuquerque-chile.jpg"],
    ["Turquoise Jewelry", "Featuring the striking blue-green beauty of turquoise, this jewelry reflects the rich artistic traditions and Southwestern style associated with New Mexico.", "images/products/albuquerque-turquoise.jpg"],
    ["Local Murals", "Celebrate Albuquerque's vibrant art scene with prints inspired by colorful local murals, bringing the city's creativity and unique character into your home.", "images/products/albuquerque-murals.jpg"]
  ]
},
 { 
  name: "Detroit",
  state: "Michigan",
  month: "Coming soon",
  color: "#C7B3E8",
  image: "images/detroit.jpg",
  items: [
    ["Pewabic Pottery", "Discover the beauty of Pewabic Pottery through its distinctive iridescent ceramic tiles and handcrafted vessels, showcasing a celebrated part of Detroit's artistic heritage.", "images/products/detroit-pewabic.jpg"],
    ["Shinola Goods", "Explore Shinola's collection of watches, leather bags, and journals, reflecting the brand's connection to Detroit design and its focus on quality craftsmanship.", "images/products/detroit-shinola.jpg"],
    ["Local art and prints", "Bring Detroit's creative spirit into your home with locally inspired art prints, ornaments, and design books celebrating the city's landmarks, culture, and artistic community.", "images/products/detroit-art.jpg"]
  ]
},
 { 
  name: "Charleston",
  state: "South Carolina",
  month: "Coming soon",
  color: "#A9D88E",
  image: "images/Charleston.jpg",
  items: [
    ["Sweetgrass Baskets", "Discover the beauty of Charleston's sweetgrass basket tradition, shaped by generations of artisans and West African weaving techniques.", "images/products/charleston-baskets.jpg"],
    ["Lowcountry Paintings", "Capture the charm of the Lowcountry with paintings inspired by Charleston's historic architecture, coastal scenery, and beautiful Southern landscapes.", "images/products/charleston-paintings.jpg"],
    ["Charleston Candle Co.", "Bring the charm of Charleston into your home with beautifully scented candles inspired by the city's Southern atmosphere, coastal surroundings, and welcoming character.", "images/products/charleston-candles.jpg"]
  ]
},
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
  ${city.items.map(item => `
    <li>
      <img src="${item[2]}" alt="${item[0]}" class="product-photo">
      <strong>${item[0]}</strong>
      <span>${item[1]}</span>
    </li>
  `).join("")}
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
