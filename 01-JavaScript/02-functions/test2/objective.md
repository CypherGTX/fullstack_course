# Exercise: Robot Milk Run (JavaScript Functions)

## 🎯 Objective
Learn how to create modular code in JavaScript by breaking down logic into single-responsibility functions, handling parameters dynamically, and formatting output strings using ES6 Template Literals.

---

## 📝 Problem Statement
You are programming a helper robot to go to the store and buy milk for you. 

The program receives two dynamic inputs:
1. **Starting Money:** The amount of money given to the robot.
2. **Cost Per Bottle:** The price of a single bottle of milk.

Your robot should calculate how many full bottles of milk it can afford, how much change is left over, and report back to you with a polite status message.


---

## 💡 Example Inputs & Outputs

**Example 1: Multiple Bottles without change**
* **Starting Money:** `15` | **Cost Per Bottle:** `2.5`
* **Output:*
  ```text
  Hello master, here is your 6 bottles of milk.
  ```

**Example 2: Single Bottle with change**
* **Starting Money:** `5` | **Cost Per Bottle:** `3`
* **Output:**
  ```text
  Hello master, here is your 1 bottle of milk and your $2.00 change.
  ```

---

## ⛔ Constraints & Rules
To successfully complete this exercise, follow these rules:

* ❌ **NO Hardcoded Values:** Do NOT hardcode the money given or the bottle price inside your functions. All values must be passed dynamically as arguments.
* ❌ **NO Monolithic Code:** All calculations (bottles count, change) must be split into dedicated helper functions.
* 🐍 **Use ES6 Template Literals:** Construct the output string using backticks (`` `Hello ${master}...` ``).
* 🔤 **Dynamic Pluralization:** Dynamically select `"bottle"` when the count is exactly `1`, and `"bottles"` for all other cases (`0` or `2+`).

* 🔢 **Whole Bottles Only:** The robot can only buy whole bottles.

---

## 🌟 Extra Challenge (Optional)
* 🛑 **Insufficient Funds:** If the starting money is less than the price of one bottle (`startingMoney < costPerBottle`), return a custom message:  
  `"Hello master, you don't have enough money to buy any milk!"`
* 💵 **Currency Precision:** Format the remaining change to 2 decimal places (e.g., `$1.50` instead of `$1.5`) using `.toFixed(2)`.