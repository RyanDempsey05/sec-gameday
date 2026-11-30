# SEC Gameday

**Live site:** https://ryandempsey05.github.io/sec-gameday/
**Repository:** https://github.com/RyanDempsey05/sec-gameday

ITEC 362 (Introduction to Web Systems), University of South Carolina, Fall 2026

## Team
- Gabe Alvey (Developer)
- Ryan Dempsey (Developer)

## Purpose and Audience
SEC Gameday is a one-stop site for SEC football fans. It puts the season schedule, team info and stats, conference news, and live scores in one clean, easy-to-read place, without the clutter of bigger sports sites. The intended audience is college football fans, especially SEC fans and students who want quick game day info.

## Pages
Home, Schedule, Teams, News, About, Contact, and Login/Register.

## Features
- Live SEC scores from ESPN's public API, auto-refreshing every 60 seconds, with a Refresh button and an error message if the feed is down (optional enhancement)
- Countdown to the SEC Championship Game (Dec 5, 4:00 PM ET)
- Team search and View Stats buttons on every team card
- Schedule search and sort by date
- News category filters
- Contact, login, register, and password recovery forms with validation
- Mobile hamburger menu and back-to-top button

## Corrections Made (Milestone 6 feedback and final review)
- Team stats now open with keyboard-accessible "View Stats / Hide Stats" buttons (aria-expanded updates)
- Search fields have visible labels; the menu and back-to-top buttons have accessible names
- "Forgot your password?" now opens a simulated recovery form with email validation
- The contact form now says it is a demo and no message was sent
- The countdown targets an explicit Eastern Time kickoff (`2026-12-05T16:00:00-05:00`) so every visitor counts down to the same moment
- Fixed schedule dates so every game falls on a 2026 Saturday (championship is Sat, Dec 5)
- Restored the visible gold focus outline for keyboard users
- Cropped and compressed the founder photos (one was 6.5 MB) so the About page loads fast

## Testing
Tested with an automated browser (Playwright) and by hand in Safari and Chrome:
- Every page at desktop (1280px) and phone (390px) widths, with no horizontal scrolling
- All nav links, images, and styles on each page
- Keyboard only: Tab through controls, Enter to open team stats, visible focus outline
- Search with matches, no matches, and empty input
- Schedule sort in both directions
- Each news filter, then back to All
- Every form with empty fields, invalid email, short password/message, mismatched passwords, and valid input
- Live scores with real ESPN data, with no games, and with the API blocked (shows a friendly error)
- Browser console checked on every page: no JavaScript errors

## Limitations and Simulations
- Login, registration, password recovery, and the contact form are simulated. No accounts are created and no emails are sent.
- The schedule, team stats, and news articles are sample content written for the project. The Live SEC Scores section is the only real-time data.
- Live scores depend on ESPN's free public endpoint, which is unofficial and could change.

## Contributions
Gabe Alvey and Ryan Dempsey worked on every part of the project together rather than splitting it up. We both:
- Planned the site and designed it in Figma
- Wrote the HTML, CSS, and JavaScript for all 7 pages
- Built the ESPN live scores feature
- Tested the site, fixed the Milestone 6 feedback, and deployed it to GitHub Pages
