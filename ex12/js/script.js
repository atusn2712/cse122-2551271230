const form = document.getElementById('form-lich');
const dayOutput = document.querySelector('.ngay');
const monthOutput = document.querySelector('.thang');
const yearOutput = document.querySelector('.nam');
const weekdayOutput = document.querySelector('.thu');
const greetingOutput = document.getElementById('loi-chao');
const dayInput = form.elements.day;

const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function formatWeekday(date) {
    return weekdayFormatter.format(date).replace(/(^|\s)\S/g, (char) => char.toUpperCase());
}

function createDate(day, month, year) {
    const date = new Date(year, month - 1, day);
    const isValid = date.getFullYear() === year
        && date.getMonth() === month - 1
        && date.getDate() === day;

    return isValid ? date : null;
}

function renderCalendar(day, month, year) {
    const date = createDate(day, month, year);

    if (!date) {
        return false;
    }

    dayOutput.textContent = day;
    monthOutput.textContent = `Tháng ${month}`;
    yearOutput.textContent = year;
    weekdayOutput.textContent = formatWeekday(date);
    return true;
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

form.addEventListener('input', () => {
    dayInput.setCustomValidity('');
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    dayInput.setCustomValidity('');

    const day = Number(dayInput.value);
    const month = Number(form.elements.month.value);
    const year = Number(form.elements.year.value);

    if (!renderCalendar(day, month, year)) {
        dayInput.setCustomValidity('Ngày không tồn tại trong tháng đã chọn.');
        dayInput.reportValidity();
        return;
    }

    dayInput.setCustomValidity('');
    renderGreeting();
});

renderCalendar(
    Number(dayInput.value),
    Number(form.elements.month.value),
    Number(form.elements.year.value)
);
renderGreeting();
setInterval(renderGreeting, 60_000);
