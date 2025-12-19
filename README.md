# toast-notification-js

🍞 Toast Notification System (Vanilla JavaScript)

A lightweight Toast Notification system built using HTML, CSS, and JavaScript.
It shows small popup messages for Success, Error, and Invalid actions with smooth animations.

Perfect for beginners who want to understand DOM manipulation, CSS animations, and event handling.

https://github.com/saqib783/toast-notification-js/blob/49f2d508ad418977ffbd8befbca2dc28d2b32391/Screenshot%20(1096).png

🚀 Features

✅ Success, Error, and Invalid notifications

⏱ Auto dismiss after 2 seconds

🎯 Smooth slide-in animation

🎨 Clean & minimal dark UI

⚡ No libraries, pure Vanilla JavaScript

🛠 Technologies Used

HTML5

CSS3

JavaScript (ES6)

📂 Project Structure
toast-notification/
│
├── index.html
├── style.css
├── script.js
└── README.md

⚙ How It Works

Buttons trigger different toast types

JavaScript dynamically creates a toast element

A CSS class (success, error, invalid) controls the color

Toast automatically removes itself after 2 seconds

🧠 Core Function
function createToast(type, message) {
  let div = document.createElement('div');
  div.classList.add('toast', type);
  div.innerText = message;
  toastContainer.appendChild(div);

  setTimeout(() => {
    div.remove();
  }, 2000);
}

📸 Preview

Clicking a button shows a toast notification at the top-right corner with a smooth animation.

📌 Use Cases

Form validation feedback

Login / signup alerts

Error handling messages

User interaction feedback

📥 How to Use

Clone the repository

Open index.html in your browser

Click any button to see the toast

🧑‍💻 Author

Saqib Rashid
Frontend Developer (Learning Phase)
From Pakistan 🇵🇰

⭐ Support

If you find this project helpful:

Star ⭐ the repository

Fork 🍴 it

Use it in your own projects

If you want, I can also:

Add icons to toasts

Add close ❌ button

Make it reusable as a JS module

Animate fade-out properly
