let endDate = document.querySelector("#end-date");
let endTime = document.querySelector("#end-time");

let d = document.querySelector("#days");
let h = document.querySelector("#hours");
let m = document.querySelector("#minutes");
let s = document.querySelector("#seconds");

let countdownInterval;

function startCountdown() {
    clearInterval(countdownInterval);

    if (!endDate.value || !endTime.value) return;

    countdownInterval = setInterval(() => {
        const targetDate = new Date(`${endDate.value}T${endTime.value}`);
        const now = new Date();
        const delta = targetDate - now;

        if (delta <= 0) {
            clearInterval(countdownInterval);
            d.value = h.value = m.value = s.value = "00";
            return;
        }

        d.value = Math.floor(delta / (1000 * 60 * 60 * 24));
        h.value = Math.floor((delta / (1000 * 60 * 60)) % 24);
        m.value = Math.floor((delta / (1000 * 60)) % 60);
        s.value = Math.floor((delta / 1000) % 60);
    }, 1000);
}

// 🔥 important
endDate.addEventListener("change", startCountdown);
endTime.addEventListener("change", startCountdown);

// 🚀 start immediately on page load
startCountdown();
