# Exercise: Dynamic Character Counter in JavaScript

## 🎯 Objective
Learn how to handle real-time DOM events, dynamically toggle element visibility, and calculate remaining characters based on user input using Vanilla JavaScript.

---

## 📝 Problem Statement
You are provided with an HTML structure containing a message textarea and a statistics paragraph that is initially hidden:

```html
    <div id="post-wrapper">
        <textarea
          maxlength="280"
          rows="8"
          cols="50"
          id="message"
          placeholder="Write your message..."
        ></textarea>
        <p id="char-info" style="display: none">
          You have written <span id="char-count">0/280</span> characters.
          <span id="char-remain">280</span> characters remaining.
        </p>
    </div>
```

Your task is to write a JavaScript script that listens to user input on the `#message` field and updates the stats paragraph dynamically in real time.

---

## 💡 Expected Behavior
* 👁️ **Visibility Toggle:** The statistics `<p>` element inside `#post-wrapper` must remain hidden (`display: none`) when the textarea is empty, and become visible (`display: block`) as soon as at least one character is entered.
* 🔢 **Live Character Count:** 
  * Update `#char-count` to show the current character count in the format `X/280` (e.g., `42/280`).
  * Update `#char-remain` to show how many characters are left until the limit (e.g., `238`).
* 🎨 **Warning Color:** When the remaining character count reaches `0`, change the text color of `#char-remain` to **red**. In all other cases, it should be **black**.

---

## ⛔ Constraints & Rules
To successfully complete this exercise, follow these rules:
* ❌ **Do NOT modify the provided HTML structure.**
* ❌ **Do NOT use CSS stylesheets or external libraries.** All dynamic styling must be handled directly via JavaScript.
* ✅ **Use the `input` event listener** on the `<textarea>` to track changes immediately as the user types or deletes text.
* ✅ **Ensure clean code and minimal DOM operations.**