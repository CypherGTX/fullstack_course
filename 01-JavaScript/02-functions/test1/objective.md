# Exercise: Life in Weeks Calculator

## 🎯 Objective
Learn how to perform mathematical operations, convert data types, and format output strings.

---

## 📝 Problem Statement
Inspired by Tim Urban's article ["Your Life in Weeks"](https://waitbutwhy.com/2014/05/life-weeks.html), write a program that calculates how many days, weeks, and months you have left if you live until **90 years old**.

The program takes your current age as input and outputs a message with the remaining time in a specific format.

### Calculation Conversions:
* **1 year** = 365 days
* **1 year** = 52 weeks
* **1 year** = 12 months

---

## 💡 Example Input & Output

**Example Input:**
```text
56
```

**Example Output:**
```text
You have 12410 days, 1768 weeks and 408 months left.
```

---

## ⛔ Constraints & Rules
To successfully complete this exercise, follow these rules:
* ⚠️ **Strict String Formatting:** Your output message must match the exact words and spacing of the example output structure:  
  `You have x days, y weeks and z months left.`
* 🔢 **Whole Numbers:** Round or convert all calculated values (`x`, `y`, `z`) to integers (whole numbers).
* ❌ **Do NOT hardcode calculated values.** Calculations must dynamically adapt to any input age up to 90.