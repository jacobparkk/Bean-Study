[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/TZzxOLln)
# BeanStudy

##  Overview

This repository represents the culminating project for CSCI 4300 – Web Programming at UGA.  
Our team collaboratively designed, developed, and deployed this full-stack web application using React + Next.js, Node.js and MongoDB. 

---

## Our Team - Ate 

| Member Name        | GitHub Username      | Role                 |
|--------------------|----------------------|----------------------|
| Nikki Azadi        | nikkiaz01            | Project Leader       |
| Jacob Park         | jacobparkk           | Project Manager      |
| Sachi Satish Kumar | sachisatish12        | Communication Leader |
| Adam Shavkin       | AdamShavkin          | GitHub Captain       |

---

## Project Features

- Authentication & Authorization (login/sign-up, protected routes)  
- Route Protection for authenticated users  
- CRUD operations for locations using MongoDB  
- Responsive UI & dynamic navigation bar
- Yelp API integration for location data and reviews  

---

## Repository Structure

```
/src
/app → Next.js App Router pages (frontend & API routes)
/components → list components
/models → Mongoose schemas / MongoDB models
/public → Static assets (images etc.)
/design → mockups.md 
/status → WEEKLY_STATUS.md
```

---

## Tech Stack

| Layer             | Technology                                   |
|-------------------|----------------------------------------------|
| Frontend          | React + Next.js (App Router)                 |
| Backend           | Next.js API Routes / Node.js                 |
| Database          | MongoDB + Mongoose                           |
| Styling           | Tailwind CSS + Custom CSS Modules            |
| Authentication    | NextAuth.js                                  |

---

## Run the development server

```
npm run dev
```

The project should now be running at:
    http://localhost:3000

## API Endpoints

| Method      | Endpoint                    | Description                    |
| ----------- | --------------------------- | ------------------------------ |
| GET         | /api/locations              | Fetch all locations            |
| POST        | /api/locations/add          | Create a new location          |
| GET         | /api/locations/[id]         | Get location by ID             |
| PUT         | /api/locations/[id]         | Update location by ID          |
| DELETE      | /api/locations/[id]         | Delete location by ID          |
| POST        | /api/users/login            | User login                     |
| POST        | /api/users/register         | User registration              |
| GET         | /api/yelp                   | Search Yelp businesses         |
| GET         | /api/yelp/details           | Get Yelp business details      |

## Database Models

**User**
| Field    | Type   | Description     |
| -------- | ------ | --------------- |
| username | String | Unique username |
| email    | String | Unique email    |
| role     | String | admin/user      |
| password | String | Hashed password |

**Location**
| Field         | Type    | Description                    |
| ------------- | ------- | ------------------------------ |
| yelpId        | String  | Yelp business ID (optional)    |
| name          | String  | Location name                  |
| imageUrl      | String  | Location image URL             |
| description   | String  | Location description           |
| url           | String  | Yelp URL (optional)            |
| rating        | Number  | Yelp rating (optional)         |
| reviewCount   | Number  | Number of reviews (optional)   |
| displayPhone  | String  | Phone number (optional)        |
| location      | Object  | Address information (optional) |
| hours         | Mixed   | Operating hours (optional)     |
| openNow       | Boolean | Current open status (optional) |

## Client Routes
| Route            | Description          |
| ---------------- | -------------------- |
| `/`              | Homepage             |
| `/login`         | User login           |
| `/register`      | User registration    |
| `/locations`     | List of locations    |
| `/locations/[id]`| View location details|
| `/about`         | About page           |
| `/contact`       | Contact page         |
| `/admin`         | Admin dashboard      |
| `/add-location`  | Add new location     |
| `/add-user`      | Add new user         |

## Narrative of Accomplishments, Challenges, and Obstacles Overcome
- The start of our project went smoothly. The UI design was aesthetically pleasing and was easy to navigate. 
- Implementing the UI was also very smooth and straightforward. 
- Once it came to connecting the db and utilizing the YelpAPI, we had lots of trouble. There were many issues including but not limited to the api keys and db password issues.
- After lots of trial and error, we were able to link everything together and complete the project.

## Future Improvements
- Add user reviews and ratings for locations
- Add location filtering and search features
- Integrate real-time availability information
- Add social features for study groups

## Acknowledgements
- Yelp Fusion API for location data and business information
- UGA CSCI 4300 Web Programming course for project framework
