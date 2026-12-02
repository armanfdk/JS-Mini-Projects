// ==========================================
// MINI-PROJECTS: FUNCTIONS, LOOPS & EVENTS
// ==========================================

// ---------------------------------------------------------
// PROJECT 1: Interactive Theme Switcher
// ---------------------------------------------------------
/*
HTML:
<button id="theme-btn">Switch Theme</button>
<div id="content-box" style="padding: 20px; border: 1px solid #ccc;">
  <h2>Hello There!</h2>
  <p>Click the button to switch themes.</p>
</div>

TASK:
1. Create a boolean variable 'isDarkMode' and set it to false.
2. Select the button and the content box.
3. Create a function 'applyTheme' that checks 'isDarkMode':
   - If true: Change content box background to '#333' and text to 'white'. Change button text to 'Light Mode'.
   - If false: Change content box background to 'white' and text to 'black'. Change button text to 'Dark Mode'.
4. Add a click event listener to the button.
5. When clicked: toggle the 'isDarkMode' variable (flip it) and call applyTheme().
*/

// Your code here:

let isDarkMode = false;
const _btn = document.querySelector('#theme-btn');
const _box = document.querySelector('#content-box');
const applyTheme = function () {
   if (isDarkMode) {
      _box.style.background = '#333';
      _box.style.color = 'white';
      _btn.textContent = 'Light Mode';

   } else {
      _box.style.background = 'white';
      _box.style.color = 'black';
      _btn.textContent = 'Dark Mode';

   }

}


_btn.addEventListener('click', function () {
   isDarkMode = !isDarkMode;
   applyTheme();

})

































// ---------------------------------------------------------
// PROJECT 2: Dynamic Rating System (Hover Effect)
// ---------------------------------------------------------
/*
HTML:
<div id="stars-container">
  <span class="star" data-value="1">★</span>
  <span class="star" data-value="2">★</span>
  <span class="star" data-value="3">★</span>
  <span class="star" data-value="4">★</span>
  <span class="star" data-value="5">★</span>
</div>
<p id="rating-text">Rating: 0</p>

TASK:
1. Select all stars using querySelectorAll('.star').
2. Select the text paragraph.
3. Use a for loop (or forEach) to add a 'mouseover' event listener to each star.
4. When hovering a star:
   - Get its 'data-value' (the rating number).
   - Change the color of that star and all previous stars to gold.
   - Update the paragraph text to show the current rating.
5. (Bonus): Add a 'mouseleave' event to the container to reset the stars.
*/

// Your code here:


// ---------------------------------------------------------
// PROJECT 3: Character Counter (Input Event)
// ---------------------------------------------------------
/*
HTML:
<textarea id="text-input" placeholder="Type something..."></textarea>
<p>Characters: <span id="char-count">0</span> / 100</p>

TASK:
1. Select the textarea and the span counter.
2. Add an 'input' event listener to the textarea.
3. Inside the listener:
   - Get the length of the textarea value.
   - Update the span text with the length.
   - If the length is greater than 100, turn the text red and show a warning.
   - If it's less than 100, keep it normal.
*/

// Your code here:


// ---------------------------------------------------------
// PROJECT 4: FAQ Accordion
// ---------------------------------------------------------
/*
HTML:
<div class="faq-item">
  <button class="faq-btn">What is JavaScript?</button>
  <p class="faq-answer" style="display: none;">JavaScript is a programming language.</p>
</div>
<div class="faq-item">
  <button class="faq-btn">What is CSS?</button>
  <p class="faq-answer" style="display: none;">CSS is used for styling.</p>
</div>

TASK:
1. Select all buttons with class 'faq-btn' using querySelectorAll.
2. Loop through them (for loop or forEach).
3. For each button, add a click event listener.
4. Inside the listener:
   - Find the next sibling element (the paragraph) using nextElementSibling.
   - Check if it's currently hidden (display === 'none').
   - If hidden, show it (display = 'block').
   - If visible, hide it (display = 'none').
*/

// Your code here:


// ---------------------------------------------------------
// PROJECT 5: Simple Quiz App
// ---------------------------------------------------------
/*
HTML:
<h2 id="question">What is 2 + 2?</h2>
<button class="answer-btn" data-answer="wrong">3</button>
<button class="answer-btn" data-answer="correct">4</button>
<button class="answer-btn" data-answer="wrong">5</button>
<p id="feedback"></p>

TASK:
1. Select all buttons with class 'answer-btn'.
2. Select the feedback paragraph.
3. Loop through the buttons and add a click event listener to each.
4. Inside the listener:
   - Check the 'data-answer' attribute of the clicked button.
   - If it's 'correct': Set feedback text to 'Correct!' and color green.
   - If it's 'wrong': Set feedback text to 'Wrong!' and color red.
   - (Bonus): Disable all buttons after one answer is selected.
*/

// Your code here: