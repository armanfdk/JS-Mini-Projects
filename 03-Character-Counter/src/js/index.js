
const _textarea = document.querySelector('#text-input');
const _spanCounter = document.querySelector('#char-count');
_textarea.addEventListener('input', function () {
   let _length = _textarea.value.length;
   _spanCounter.textContent = _length;
   if (_length > 100) {
      _spanCounter.style.color = 'red';
      _spanCounter.textContent = `${_length} / 100 - Exceeds character limit!`;

   } else {
      _spanCounter.style.color = '#333';
   }
})