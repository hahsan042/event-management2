# Event Management Web Application

[Live Demo](https://event-management-zvc1.vercel.app/)

A **Next.js + Express.js + MongoDB** based Event Management application. Users can view events, see details, and (if logged in) add new events. This project demonstrates full-stack CRUD operations, basic authentication, and responsive UI.

---

## Features

* **Landing Page:** 7 sections including Hero, About, Events, Testimonials, Contact & Footer.
* **Authentication:** Mock login with cookies. Protects restricted pages.
* **Event List Page:** Publicly accessible; fetches data from Express.js API/MongoDB.
* **Event Details Page:** Shows full details of a single event.
* **Add Event (Protected):** Authenticated users can add events with a form. Includes toast notifications.

---

## Technologies Used

* **Frontend:** Next.js 15/16 (App Router), React.js
* **Backend:** Express.js, MongoDB
* **Styling:** Tailwind CSS
* **Authentication:** Cookies-based mock login
* **Hosting:** Vercel (Frontend)

---

## Installation

```bash
git clone <your-repo-link>
cd event-management
```

**Backend setup:**

```bash
cd server
npm install
# set MONGO_URI in .env
npm run dev
```

**Frontend setup:**

```bash
cd ../client
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## Routes

| Route         | Access    | Description    |
| ------------- | --------- | -------------- |
| `/`           | Public    | Landing Page   |
| `/login`      | Public    | Login Page     |
| `/events`     | Public    | List of Events |
| `/events/:id` | Public    | Event Details  |
| `/events/add` | Protected | Add New Event  |

---

## Mock Login Credentials

* **Email:** ahsan042@gmail.com
* **Password:** ahsan042

---

## Live Demo

[https://event-management-zvc1.vercel.app/](https://event-management-zvc1.vercel.app/)
