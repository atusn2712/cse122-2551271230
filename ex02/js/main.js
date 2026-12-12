const bookButton = document.getElementById('dat-tour');
const statusLine = document.querySelector('.tour-status');

if (bookButton && statusLine) {
  bookButton.addEventListener('click', () => {
    statusLine.textContent = 'Cảm ơn bạn! Hoàn Mỹ sẽ liên hệ trong 24 giờ.';
  });
}
