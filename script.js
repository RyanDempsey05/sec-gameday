// ===== SEC GAMEDAY JAVASCRIPT =====

// hamburger menu on phones
function setupMobileMenu() {
    const btn = document.getElementById("menuBtn");
    const nav = document.getElementById("navList");
    if (!btn) return;

    btn.addEventListener("click", function () {
        const open = nav.classList.toggle("nav-open");
        btn.innerHTML = open ? "&#10005;" : "&#9776;";
        btn.setAttribute("aria-expanded", open);
    });
}

// back to top button
function setupBackToTop() {
    const btn = document.getElementById("backToTop");
    if (!btn) return;

    window.addEventListener("scroll", function () {
        btn.classList.toggle("visible", window.scrollY > 300);
    });
    btn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// countdown to the sec championship (eastern time)
function setupCountdown() {
    if (!document.getElementById("days")) return;
    const kickoff = new Date("2026-12-05T16:00:00-05:00");

    function update() {
        const msLeft = Math.max(kickoff - new Date(), 0);
        document.getElementById("days").textContent = twoDigits(msLeft / 86400000);
        document.getElementById("hours").textContent = twoDigits(msLeft / 3600000 % 24);
        document.getElementById("minutes").textContent = twoDigits(msLeft / 60000 % 60);
        document.getElementById("seconds").textContent = twoDigits(msLeft / 1000 % 60);
    }

    update();
    setInterval(update, 1000);
}

// adds a 0 in front so 7 shows as 07
function twoDigits(number) {
    return String(Math.floor(number)).padStart(2, "0");
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// one function that checks all the forms
function setupForm(formId, fields, successMessage) {
    const form = document.getElementById(formId);
    if (!form) return;
    const feedback = form.querySelector(".form-feedback");

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let valid = true;

        form.querySelectorAll(".error-text").forEach(function (error) {
            error.style.display = "none";
        });
        feedback.textContent = "";
        feedback.classList.remove("success");

        fields.forEach(function (field) {
            const value = document.getElementById(field.id).value.trim();
            let message = "";

            if (field.type === "email" && !isValidEmail(value)) {
                message = "Please enter a valid email.";
            } else if (field.type === "text" && value.length < field.min) {
                message = field.message;
            } else if (field.type === "password" && value.length < 6) {
                message = "Password must be at least 6 characters.";
            } else if (field.type === "confirm" && value !== document.getElementById(field.match).value.trim()) {
                message = "Passwords do not match.";
            }

            if (message) {
                const error = document.getElementById(field.id + "-error");
                error.textContent = message;
                error.style.display = "block";
                valid = false;
            }
        });

        if (valid) {
            feedback.textContent = successMessage;
            feedback.classList.add("success");
            form.reset();
        }
    });
}

// forgot password form
function setupPasswordRecovery() {
    const btn = document.getElementById("forgot-btn");
    const form = document.getElementById("recover-form");
    if (!btn) return;

    btn.addEventListener("click", function () {
        form.hidden = !form.hidden;
        btn.setAttribute("aria-expanded", !form.hidden);
    });
}

// search bar for teams and schedule
function setupSearch(inputId, itemSelector, messageId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const items = document.querySelectorAll(itemSelector);
    const message = document.getElementById(messageId);

    input.addEventListener("input", function () {
        const text = input.value.toLowerCase().trim();
        let shown = 0;

        items.forEach(function (item) {
            const match = item.textContent.toLowerCase().includes(text);
            item.style.display = match ? "" : "none";
            if (match) shown++;
        });

        message.textContent = shown === 0 ? "No results found." : "";
    });
}

// view stats buttons on the teams page
function setupTeamStats() {
    document.querySelectorAll(".stats-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const open = btn.nextElementSibling.classList.toggle("show");
            btn.textContent = open ? "Hide Stats" : "View Stats";
            btn.setAttribute("aria-expanded", open);
        });
    });
}

// sort schedule by date
function setupScheduleSort() {
    const btn = document.getElementById("sort-date-btn");
    if (!btn) return;
    const tbody = document.querySelector("#schedule-table tbody");
    let newestFirst = false;

    btn.addEventListener("click", function () {
        newestFirst = !newestFirst;
        const rows = Array.from(tbody.rows);

        rows.sort(function (a, b) {
            const difference = new Date(a.dataset.date) - new Date(b.dataset.date);
            return newestFirst ? -difference : difference;
        });

        rows.forEach(function (row) {
            tbody.appendChild(row);
        });
        btn.textContent = newestFirst ? "Showing Newest First" : "Showing Oldest First";
    });
}

// news filter buttons
function setupNewsFilter() {
    const buttons = document.querySelectorAll(".filter-btn");
    const articles = document.querySelectorAll(".news-card");
    const message = document.getElementById("news-msg");

    buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const category = btn.dataset.filter;
            buttons.forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");

            let shown = 0;
            articles.forEach(function (article) {
                const match = category === "all" || article.dataset.category === category;
                article.style.display = match ? "" : "none";
                if (match) shown++;
            });

            message.textContent = category === "all" ? "" : "Showing " + shown + " article(s).";
        });
    });
}

// live scores from the espn api
async function loadScores() {
    const url = "https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?groups=8";
    const list = document.getElementById("live-scores");
    const message = document.getElementById("scores-msg");
    message.textContent = "Loading live scores...";

    try {
        const response = await fetch(url);
        const data = await response.json();

        list.innerHTML = "";
        data.events.forEach(function (game) {
            list.innerHTML += scoreCard(game);
        });

        message.textContent = data.events.length === 0
            ? "No SEC games this week."
            : "Last updated " + new Date().toLocaleTimeString() + " (source: ESPN)";
    } catch (error) {
        message.textContent = "Live scores are unavailable right now. Please try again later.";
    }
}

function scoreCard(game) {
    const teams = game.competitions[0].competitors;
    const home = teams.find(function (t) { return t.homeAway === "home"; });
    const away = teams.find(function (t) { return t.homeAway === "away"; });
    const started = game.status.type.state !== "pre";

    return `<li class="card">
        <span class="tag">${game.status.type.shortDetail}</span>
        ${teamRow(away, started)}
        ${teamRow(home, started)}
    </li>`;
}

function teamRow(team, started) {
    const logo = team.team.logo ? `<img src="${team.team.logo}" alt="">` : "";
    const score = started ? team.score : "";
    return `<p class="team-row">${logo}<span>${team.team.shortDisplayName}</span><strong>${score}</strong></p>`;
}

function setupLiveScores() {
    if (!document.getElementById("live-scores")) return;
    loadScores();
    setInterval(loadScores, 60000);
    document.getElementById("refresh-scores").addEventListener("click", loadScores);
}

// run everything when the page loads
document.addEventListener("DOMContentLoaded", function () {
    setupMobileMenu();
    setupBackToTop();
    setupCountdown();

    setupForm("contact-form", [
        { id: "contact-name", type: "text", min: 1, message: "Please enter your name." },
        { id: "contact-email", type: "email" },
        { id: "contact-message", type: "text", min: 10, message: "Message must be at least 10 characters." }
    ], "Thanks! This is a demo form, so no message was actually sent.");

    setupForm("login-form", [
        { id: "login-email", type: "email" },
        { id: "login-password", type: "password" }
    ], "Sign in successful! (simulated)");

    setupForm("register-form", [
        { id: "register-name", type: "text", min: 2, message: "Please enter your name." },
        { id: "register-email", type: "email" },
        { id: "register-password", type: "password" },
        { id: "register-confirm", type: "confirm", match: "register-password" }
    ], "Account created! Welcome to SEC Gameday. (simulated)");

    setupForm("recover-form", [
        { id: "recover-email", type: "email" }
    ], "Demo only: a real site would email a reset link. No email was sent.");

    setupPasswordRecovery();
    setupSearch("team-search", ".team-card", "team-msg");
    setupSearch("schedule-search", "#schedule-table tbody tr", "schedule-msg");
    setupTeamStats();
    setupScheduleSort();
    setupNewsFilter();
    setupLiveScores();
});
