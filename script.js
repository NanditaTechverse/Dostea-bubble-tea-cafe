// ===================================
// DOSTEA - MENU NAVIGATION
// ===================================

// Currently selected drink
let currentDrinkIndex = 0;

// Total number of drinks
const totalDrinks = 8;

// Select navigation elements

const nextButton = document.getElementById("nextDrink");
const prevButton = document.getElementById("prevDrink");

const navigationDots = document.querySelectorAll(".slide-dot");

// Function to update the selected navigation dot

function updateNavigation() {

    navigationDots.forEach(function(dot, index) {

        if (index === currentDrinkIndex) {
            dot.classList.add("active");
        } else {
            dot.classList.remove("active");
        }

    });

}

// Next drink button

nextButton.addEventListener("click", function() {

    currentDrinkIndex++;

    if (currentDrinkIndex >= totalDrinks) {
        currentDrinkIndex = 0;
    }

    showDrink();

});


// Previous drink button

prevButton.addEventListener("click", function() {

    currentDrinkIndex--;

    if (currentDrinkIndex < 0) {
        currentDrinkIndex = totalDrinks - 1;
    }

    showDrink();

});

// Click on a dot to select a drink
navigationDots.forEach(function(dot) {
    dot.addEventListener("click", function() {
        currentDrinkIndex = Number(dot.dataset.index);
        showDrink();
    });
});

// All DOSTEA signature drinks

const drinks = [

    {
        name: "Berry Bliss",
        background: "BERRY",
        flavour: "Strawberry Bubble Tea",
        description: "Too sweet to handle, too berry to resist. Your strawberry-era starts here! 🍓",
        price: 149,
        color: "#F8DDE9",
        image: "./assets/dostea_berry_bliss_transparent.png"
    },

    {
        name: "Matcha Magic",
        background: "MATCHA",
        flavour: "Matcha Bubble Tea",
        description: "A little earthy, a little creamy, and completely matcha-made in heaven! 💚",
        price: 179,
        color: "#DCE8D2",
        image: "./assets/dostea_matcha_magic_transparent.png"
    },

    {
        name: "Purple Haze",
        background: "PURPLE",
        flavour: "Taro Bubble Tea",
        description: "Dreamy, creamy and giving main-character energy! 💜",
        price: 169,
        color: "#E5D9F2",
        image: "./assets/dostea_purple_haze_transparent.png"
    },

    {
        name: "Sugar Rush",
        background: "SUGAR",
        flavour: "Classic Milk Bubble Tea",
        description: "Sweetness overload because life's too short for boring sips! 🍬",
        price: 149,
        color: "#F9E5C9",
        image: "./assets/dostea_sugar_rush_transparent.png"
    },

    {
        name: "Choco Loco",
        background: "CHOCO",
        flavour: "Chocolate Bubble Tea",
        description: "Chocolate cravings? Consider them officially handled! 🍫",
        price: 179,
        color: "#E9D2C3",
        image: "./assets/dostea_choco_loco_transparent.png"
    },

    {
        name: "Mango Mania",
        background: "MANGO",
        flavour: "Mango Bubble Tea",
        description: "Tropical sunshine in a cup. Mango season is a whole mood! 🥭",
        price: 169,
        color: "#F8E2AD",
        image: "./assets/dostea_mango_mania_transparent.png"
    },

    {
        name: "Berry Blue",
        background: "BLUE",
        flavour: "Blueberry Bubble Tea",
        description: "Berry sweet with a little blue-sky magic! 🫐",
        price: 179,
        color: "#D8E5F5",
        image: "./assets/dostea_berry_blue_transparent.png"
    },

    {
        name: "Milky Way",
        background: "MILKY",
        flavour: "Vanilla Milk Bubble Tea",
        description: "Smooth, dreamy and out-of-this-world delicious! ✨",
        price: 159,
        color: "#EEE5D5",
        image: "./assets/dostea_milky_way_transparent.png"
    }

];

// Select drink showcase elements

const drinkName = document.querySelector(".drink-information h2");

const drinkNumber = document.querySelector(".drink-number");

const drinkFlavour = document.querySelector(".drink-flavour");

const drinkDescription = document.querySelector(".drink-description");

const drinkPrice = document.querySelector(".drink-price");

const backgroundText = document.querySelector(".drink-background-text");

const drinkCircle = document.querySelector(".drink-circle");

const drinkImage = document.querySelector(".drink-image");

// Function to display the selected drink
let imageChangeTimer;
function showDrink() {

    // Get the selected drink
    const drink = drinks[currentDrinkIndex];

    // Update drink information
    drinkName.textContent = drink.name;

    drinkNumber.textContent =
        `0${currentDrinkIndex + 1} / 08 · SIGNATURE SERIES`;

    drinkFlavour.textContent = drink.flavour;

    drinkDescription.textContent = drink.description;

    drinkPrice.innerHTML =
        `₹${drink.price} <span>/ 300 ml</span>`;

    // Update background typography
    backgroundText.textContent = drink.background;

    // Restart the pop animation
    drinkImage.classList.remove("pop");

    void drinkImage.offsetWidth;

    drinkImage.classList.add("pop");

    // Update circle colour

    drinkCircle.style.backgroundColor = drink.color;
    clearTimeout(imageChangeTimer);
    if (drink.image) {

    drinkImage.style.opacity = "0";

    imageChangeTimer = setTimeout(function() {
        drinkImage.src = drink.image;
        drinkImage.style.opacity = "1";
        }, 300);
    }
    else {
    drinkImage.style.opacity = "1";
    }
    drinkImage.alt = `DOSTEA ${drink.name} Bubble Tea`;

    // Update navigation dots
    updateNavigation();

}

// LYCHEE SPLASH ANIMATION ON SCROLL

// FRUIT TEA COLLECTION

const fruitDrinks = [
    {
        name: "Lychee Love ♡",
        flavour: "Lychee Iced Tea",
        description: "A burst of juicy lychee, with a hint of tea magic. ♡",
        price: 149,
        cup: "./assets/lychee-love-cup.png",
        splash: "./assets/lychee-flavour-splash.png"
    },
    {
        name: "Blueberry Pop ♡",
        flavour: "Blueberry Iced Tea",
        description: "A berrylicious burst of blueberry goodness! 🫐",
        price: 129,
        cup: "./assets/blueberry-pop-cup.png",
        splash: "./assets/blueberry-flavour-splash.png"
    },
    {
        name: "Berry Blush ♡",
        flavour: "Berry Iced Tea",
        description: "A little berry sweetness with a refreshing twist. ♡",
        price: 139,
        cup: "",
        splash: ""
    },
    {
        name: "Passion Punch ♡",
        flavour: "Passion Fruit Iced Tea",
        description: "A tropical splash of sunshine in every sip! ♡",
        price: 129,
        cup: "",
        splash: ""
    }
];

// FRUIT TEA SHOWCASE ELEMENTS

const fruitName = document.querySelector(".fruit-information h2");
const fruitNumber = document.querySelector(".fruit-number");
const fruitFlavour = document.querySelector(".fruit-flavour");
const fruitDescription = document.querySelector(".fruit-description");
const fruitPrice = document.querySelector(".fruit-price");

const fruitCup = document.querySelector(".fruit-drink-image");
const fruitSplash = document.querySelector(".fruit-splash");

const fruitDots = document.querySelectorAll(".fruit-dot");

let currentFruitIndex = 0;


// DISPLAY SELECTED FRUIT TEA

function showFruitDrink(index) {

    const drink = fruitDrinks[index];

    fruitName.textContent = drink.name;

    fruitNumber.textContent =
        `0${index + 1} / 04 · FRUIT TEA COLLECTION`;

    fruitFlavour.textContent = drink.flavour;

    fruitDescription.textContent = drink.description;

    fruitPrice.innerHTML =
        `₹${drink.price} <span>/ 300 ml</span>`;

    fruitCup.src = drink.cup;
    fruitSplash.src = drink.splash;

    fruitDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });

    currentFruitIndex = index;
}

// FRUIT TEA NAVIGATION

fruitDots.forEach((dot, index) => {

    if (!fruitDrinks[index].cup) {
        dot.disabled = true;
        return;
    }

    dot.addEventListener("click", function () {

        showFruitDrink(index);

        // Replay splash animation
        fruitSplash.classList.remove("animate-splash");

        void fruitSplash.offsetWidth;

        fruitSplash.classList.add("animate-splash");

    });

});

// FRUIT TEA SPLASH ANIMATION ON SCROLL

const fruitSection = document.querySelector("#fruit-tea");

const fruitSplashObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            fruitSplash.classList.remove("animate-splash");

            void fruitSplash.offsetWidth;

            fruitSplash.classList.add("animate-splash");

        } else {

            fruitSplash.classList.remove("animate-splash");

        }

    });

}, {
    threshold: 0.3
});

fruitSplashObserver.observe(fruitSection);