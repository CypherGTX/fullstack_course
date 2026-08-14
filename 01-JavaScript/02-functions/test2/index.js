const moneyInput = document.getElementById("moneyInput");
const bottleCostInput = document.getElementById("bottleCostInput");
const calculateButton = document.getElementById("calculateButton");
const result = document.getElementById("result");

calculateButton.addEventListener("click", function () {
  const money = Number(moneyInput.value);
  const bottleCost = Number(bottleCostInput.value);

  if (isNaN(money) || isNaN(bottleCost) || money < 0 || bottleCost <= 0) {
    result.textContent = "Please enter valid numbers for money and bottle cost.";
    result.style.display = "block";
    return;
  } else if (money < bottleCost) {
    result.textContent = "Hello master, you don't have enough money to buy any milk!";
    result.style.display = "block";
    return;
  } else {
    const bottleWord = calcBottle(money, bottleCost) === 1 ? "bottle" : "bottles";
    const changeMessage = calcChange(money, bottleCost) === 0 ? "." : ` and your $${calcChange(money, bottleCost).toFixed(2)} change.`;

    result.textContent = `Hello master, here is your ${calcBottle(money, bottleCost)} ${bottleWord} of milk${changeMessage}`;
  }

  result.style.display = "block";
});

function calcBottle(startingMoney, costPerBottle) {
  let amountOfBottles = Math.floor(startingMoney / costPerBottle);
  return amountOfBottles;
}

function calcChange(startingMoney, costPerBottle) {
  let change =
    startingMoney - calcBottle(startingMoney, costPerBottle) * costPerBottle;
  return change;
}
