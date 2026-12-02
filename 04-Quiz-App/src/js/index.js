// 1. Select all buttons with class 'answer-btn'.
// 2. Select the feedback paragraph.
// 3. Loop through the buttons and add a click event listener to each.
// 4. Inside the listener:
//    - Check the 'data-answer' attribute of the clicked button.
//    - If it's 'correct': Set feedback text to 'Correct!' and color green.
//    - If it's 'wrong': Set feedback text to 'Wrong!' and color red.
//    - (Bonus): Disable all buttons after one answer is selected.

const _allbtns = document.querySelectorAll('.answer-btn');
const _feedP = document.getElementById('feedback');
_allbtns.forEach(function (val) {
   val.addEventListener('click', function () {
      const ans = this.getAttribute('data-answer');
      if (ans === 'correct') {
         _feedP.textContent = 'Correct!';
         _feedP.style.color = 'green';
      } else {
         _feedP.innerText = 'Wrong!';
         _feedP.style.color = 'red';
      }
      _allbtns.forEach(function (b) {
         b.disabled = true;

      })
   })
})

