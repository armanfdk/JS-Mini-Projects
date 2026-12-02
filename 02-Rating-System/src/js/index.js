

// TASK:
// 1. Select all stars using querySelectorAll('.star').
// 2. Select the text paragraph.
// 3. Use a for loop (or forEach) to add a 'mouseover' event listener to each star.
// 4. When hovering a star:
//    - Get its 'data-value' (the rating number).
//    - Change the color of that star and all previous stars to gold.
//    - Update the paragraph text to show the current rating.
// 5. (Bonus): Add a 'mouseleave' event to the container to reset the stars.
// */


let _spans = document.querySelectorAll('.star');
let _p = document.getElementById('rating-text');
let container = document.querySelector('#stars-container');

_spans.forEach(function (val, i) {
   val.addEventListener('mouseover', function () {
      const _value = Number(this.getAttribute('data-value'));
      _spans.forEach(function (s, index) {
         s.style.color = index < _value ? 'gold' : '#333';
      })
      _p.textContent = `Rating: ${_value}`;

   })
})
container.addEventListener('mouseleave', function () {
   _spans.forEach(function (z, i) {
      z.style.color = '#333';

   })
})