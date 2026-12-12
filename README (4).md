# Train Ticket Booking System

A front-end train ticket booking web app built with HTML, CSS and JavaScript.

## Features
- Station autocomplete across 170+ stations and junctions (name, alias or code; type "bana" for Banaganapalle, "tiru" for Tirupati). Stations with train data are marked 🚆. Real trains such as 17261/17262 Guntur–Tirupati Express, Nandyal–Kadapa DEMUs and Godavari Express
- Classes per train (Second Sitting, Sleeper, AC 3 Tier, AC 2 Tier) with distance-based fares and seat availability
- Book up to 4 passengers per ticket with form validation
- Instant confirmation with a unique 10-digit PNR and allotted seat numbers
- My Bookings page: search by PNR or passenger name, cancel tickets with 80% refund
- Bookings are saved in the browser (localStorage), so they remain after refresh
- Responsive dark interface

## Tech Stack
HTML5, CSS3, JavaScript (ES6), localStorage. No backend, no framework.

- Orbiting-train loader, then the results interface opens
- Schedule tab: upcoming trips with countdowns and full timetable for any station
- Track your train: timeline with a moving train, ETA at your station and destination (estimated from the timetable)
- Destination alarm (sound, vibration and notification) that rings before your stop while the page is open
- Moving train background overlay
- Animated train loaders, ticket print and CONFIRMED stamp on booking

## Note
Train names and numbers are real. Timings for 12727/12728 and 57305/57306 follow public timetables (stops marked ~ are approximate). Seats, fares and tracking are simulated; confirm real details on IRCTC or NTES.

## Run locally
Open `index.html` in a browser.

## Live Demo
https://vijaykumary1318-int.github.io/train-ticket-booking/

## Author
Yerikala Vijaya Kumar
