// test 1 ---------------------------------------------------------------------------------

const extractNumbers = (str) => {
  const matches = str.match(/\d/g);

  return matches ? matches.map(Number) : [];
};

console.log(extractNumbers("a1fg5hj6"));
console.log(extractNumbers("abc"));
console.log(extractNumbers("123abc45"));

// test 2-------------------------------------------------------------------------------------------
let a = 0
let b =  1

function fibonacciWithDelay(a = 0, b = 1) {
  console.log(a);
  if (a + b > 144) return;

  fibonacciWithDelay(b, a + b);
}

fibonacciWithDelay();

// test 3----------------------------------------------------------------------------------------------
async function fetchProductTitles() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    const titles = data.map((item) => item.title);
    console.log(titles);
  } catch (error) {
    console.error("ошибка", error);
  }
}

fetchProductTitles();

// test 4 ---------------------------------------------------------------------------------------------

const container = document.querySelector("#button-container");
container.addEventListener("click", (event) => {
  const target = event.target;

  if (target.tagName.toLowerCase() === "button") {
    document.body.style.backgroundColor = target.textContent;
  }
});

// test 5----------------------------------------------------------------------------------------------------

const box = document.querySelector(".box");
const Btnbox = document.querySelector(".btn-box");

Btnbox.onclick = () => {
  box.classList.toggle("toggle");
};

// test 6

const h1 = document.querySelector("h1");

let zero = 0;

setInterval(() => {
  zero++;
  if (zero <= 100) {
    h1.innerText = zero;
  }
  // h1.innerText = zero
}, 1);

// test 7
