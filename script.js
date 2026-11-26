
const $ = (id) => document.getElementById(id);

const elements = {
    hours: $("hours"),
    minutes: $("minutes"),
    seconds: $("seconds"),
    ampm: $("ampm"),
    day: $("day"),
    date: $("date"),
    timezone: $("timezone"),
    hourHand: $("hourHand"),
    minuteHand: $("minuteHand"),
    secondHand: $("secondHand"),
    btn12: $("btn12"),
    btn24: $("btn24")
};

let is24Hour = false;

const pad = (value) => String(value).padStart(2, "0");

function updateClock() {

    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Digital time

    const displayHours = is24Hour
        ? hours
        : hours % 12 || 12;

    elements.hours.textContent = pad(displayHours);
    elements.minutes.textContent = pad(minutes);
    elements.seconds.textContent = pad(seconds);

    elements.ampm.textContent = is24Hour
        ? ""
        : hours >= 12 ? "PM" : "AM";

    // Date and day

    elements.day.textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long"
        });

    elements.date.textContent =
        now.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    // Local timezone

    const offset = -now.getTimezoneOffset();
    const sign = offset >= 0 ? "+" : "-";
    const absoluteOffset = Math.abs(offset);

    const offsetHours = pad(Math.floor(absoluteOffset / 60));
    const offsetMinutes = pad(absoluteOffset % 60);

    elements.timezone.textContent =
        `${Intl.DateTimeFormat().resolvedOptions().timeZone} (UTC${sign}${offsetHours}:${offsetMinutes})`;

    // Smooth analog hands

    const milliseconds = now.getMilliseconds();

    const smoothSeconds = seconds + milliseconds / 1000;
    const smoothMinutes = minutes + smoothSeconds / 60;
    const smoothHours = (hours % 12) + smoothMinutes / 60;

    elements.secondHand.style.transform =
        `translateX(-50%) rotate(${smoothSeconds * 6}deg)`;

    elements.minuteHand.style.transform =
        `translateX(-50%) rotate(${smoothMinutes * 6}deg)`;

    elements.hourHand.style.transform =
        `translateX(-50%) rotate(${smoothHours * 30}deg)`;
}

// Format selection

function setFormat(format) {

    is24Hour = format === 24;

    elements.btn12.classList.toggle("active", !is24Hour);
    elements.btn24.classList.toggle("active", is24Hour);

    updateClock();
}

elements.btn12.addEventListener("click", () => setFormat(12));
elements.btn24.addEventListener("click", () => setFormat(24));

// Start clock

updateClock();

function scheduleNextUpdate() {
    updateClock();

    const delay = 1000 - new Date().getMilliseconds();

    setTimeout(scheduleNextUpdate, delay);
}

scheduleNextUpdate();
