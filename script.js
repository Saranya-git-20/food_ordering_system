// 1. Fetch and show menu
async function getMenu() {
  try {
    let res = await fetch("https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json");
    let data = await res.json();
    let menuContainer = document.getElementById("menu-container");
    menuContainer.innerHTML = "";

    data.forEach(item => {
      let div = document.createElement("div");
      div.classList.add("menu-item");
      div.innerHTML = `
        <img src="${item.imgSrc}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>$${item.price}/-</p>
      `;
      menuContainer.appendChild(div);
    });
  } catch (err) {
    console.error("Error fetching menu:", err);
  }
}

// 2. Take order (choose 3 burgers randomly)
function TakeOrder() {
  return new Promise((resolve) => {
    setTimeout(async () => {
      let res = await fetch("https://raw.githubusercontent.com/saksham-accio/f2_contest_3/main/food.json");
      let data = await res.json();
      let burgers = data.filter(item => item.name.toLowerCase().includes("burger"));

      let order = [];
      for (let i = 0; i < 3; i++) {
        let randomBurger = burgers[Math.floor(Math.random() * burgers.length)];
        order.push(randomBurger);
      }

      resolve(order);
    }, 2500);
  });
}

// 3. Order Preparation
function orderPrep() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: false });
    }, 1500);
  });
}

// 4. Payment
function payOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ order_status: true, paid: true });
    }, 1000);
  });
}

// 5. Thank you
function thankyouFnc() {
  alert("Thank you for eating with us today!");
}

// Handle promises back-to-back
async function processOrder() {
  let order = await TakeOrder();
  console.log("Order received:", order);

  let prep = await orderPrep();
  console.log("Order prepared:", prep);

  let payment = await payOrder();
  console.log("Payment done:", payment);

  if (payment.paid) {
    thankyouFnc();
  }
}

// Call order process (simulate after 2 seconds on load)
setTimeout(processOrder, 2000);
