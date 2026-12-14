const form = document.getElementById('form-lich');
const dayOutput = document.querySelector('.ngay');
const monthOutput = document.querySelector('.thang');
const yearOutput = document.querySelector('.nam');
const weekdayOutput = document.querySelector('.thu');
const greetingOutput = document.getElementById('loi-chao');

const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function renderCalendar(day, month, year) {
    const date = new Date(year, month - 1, day);

    dayOutput.textContent = day;
    monthOutput.textContent = `Tháng ${month}`;
    yearOutput.textContent = year;
    weekdayOutput.textContent = weekdayFormatter.format(date);
}

function renderGreeting() {
    const hour = new Date().getHours();

    if (hour < 12) {
        greetingOutput.textContent = 'Chào buổi sáng!';
    } else if (hour < 18) {
        greetingOutput.textContent = 'Chào buổi chiều!';
    } else {
        greetingOutput.textContent = 'Chào buổi tối!';
    }
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const day = Number(form.elements.day.value);
    const month = Number(form.elements.month.value);
    const year = Number(form.elements.year.value);

    renderCalendar(day, month, year);
    renderGreeting();
});

renderCalendar(
    Number(form.elements.day.value),
    Number(form.elements.month.value),
    Number(form.elements.year.value)
);
renderGreeting();
