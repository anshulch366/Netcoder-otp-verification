const boxes = [...document.querySelectorAll('.otp-inputs input')];
const form = document.querySelector('#otp-form');
const statusText = document.querySelector('#status');
const resend = document.querySelector('#resend');
const modal = document.querySelector('.otp-modal');

boxes.forEach((box, index) => {
  box.addEventListener('input', () => {
    box.value = box.value.replace(/\D/g, '').slice(-1);
    if (box.value && boxes[index + 1]) boxes[index + 1].focus();
  });
  box.addEventListener('keydown', event => {
    if (event.key === 'Backspace' && !box.value && boxes[index - 1]) boxes[index - 1].focus();
    if (event.key === 'ArrowLeft' && boxes[index - 1]) boxes[index - 1].focus();
    if (event.key === 'ArrowRight' && boxes[index + 1]) boxes[index + 1].focus();
  });
  box.addEventListener('paste', event => {
    const digits = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!digits) return;
    event.preventDefault();
    digits.split('').forEach((digit, i) => { boxes[i].value = digit; });
    boxes[Math.min(digits.length, 5)].focus();
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const code = boxes.map(box => box.value).join('');
  statusText.classList.toggle('error', code.length !== 6);
  statusText.textContent = code.length === 6
    ? 'Demo only: code entered. Connect an SMS service to verify it.'
    : 'Please enter all 6 digits of your verification code.';
  if (code.length !== 6) boxes.find(box => !box.value)?.focus();
});

resend.addEventListener('click', () => {
  boxes.forEach(box => box.value = '');
  statusText.classList.remove('error');
  statusText.textContent = 'A new demo code has been requested.';
  boxes[0].focus();
});

document.querySelector('.close').addEventListener('click', () => {
  modal.hidden = true;
});
