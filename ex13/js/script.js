const clockDisplay = document.getElementById('clock-display');
const greetingOutput = document.getElementById('greeting');
const colonElements = document.querySelectorAll('.colon');

const digitElements = {
    hourTens: document.getElementById('hour-tens'),
    hourUnits: document.getElementById('hour-units'),
    minuteTens: document.getElementById('minute-tens'),
    minuteUnits: document.getElementById('minute-units'),
    secondTens: document.getElementById('second-tens'),
    secondUnits: document.getElementById('second-units')
};

let colonVisible = true;

function digitSource(digit) {
    return `images/${String(digit).padStart(2, '0')}.gif`;
}

function twoDigits(value) {
    return String(value).padStart(2, '0');
}

function greetingFor(hour) {
    if (hour < 12) {
        return 'Chào buổi sáng!';
    }

    if (hour < 18) {
        return 'Chào buổi chiều!';
    }

    return 'Chào buổi tối!';
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    digitElements.hourTens.src = digitSource(Math.floor(hours / 10));
    digitElements.hourUnits.src = digitSource(hours % 10);
    digitElements.minuteTens.src = digitSource(Math.floor(minutes / 10));
    digitElements.minuteUnits.src = digitSource(minutes % 10);
    digitElements.secondTens.src = digitSource(Math.floor(seconds / 10));
    digitElements.secondUnits.src = digitSource(seconds % 10);

    colonElements.forEach((colon) => {
        colon.style.visibility = colonVisible ? 'visible' : 'hidden';
    });
    colonVisible = !colonVisible;

    const greeting = greetingFor(hours);
    if (greetingOutput.textContent !== greeting) {
        greetingOutput.textContent = greeting;
    }
    clockDisplay.setAttribute(
        'aria-label',
        `Đồng hồ ${twoDigits(hours)} giờ ${twoDigits(minutes)} phút ${twoDigits(seconds)} giây`
    );
}

updateClock();
setInterval(updateClock, 1000);
