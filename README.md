# Express + MongoDB REST API (DevContainer Lab)

## Group Members

- **Student 1:** Sai Rishitha Madira
- **Student 2:** Bhanu Sanjay Gandepalli 

> All development for this lab was completed inside the **VS Code DevContainer**, as required.

---

## Project Overview

This project implements a simple **REST API** using **Express.js** and **MongoDB Atlas**, following the official MongoDB tutorial:

> https://www.mongodb.com/resources/languages/express-mongodb-rest-api-tutorial

The API exposes CRUD operations for a basic blogging platform using documents from the **`sample_training.posts`** collection.  
A small React frontend (`app/listings`) consumes the API and displays the latest posts.

---

## Tech Stack

- **Backend:** Node.js, Express.js, MongoDB Atlas, dotenv, cors, nodemon  
- **Frontend (optional):** React (Create React App) in `app/listings`  
- **Environment:** VS Code DevContainer  
  - Image: `mcr.microsoft.com/devcontainers/javascript-node:1-22-bookworm`

---

## Project Structure (High-Level)

```text
.
├── .devcontainer/           # DevContainer configuration
├── server/                  # Express + MongoDB API
│   ├── .env                 # ATLAS_URI + PORT (not committed)
│   ├── index.mjs            # Express server entry point
│   ├── loadEnvironment.mjs  # Loads env variables with dotenv
│   ├── db/
│   │   └── conn.mjs         # MongoDB Atlas connection (exports db)
│   └── routes/
│       └── posts.mjs        # /posts REST routes (CRUD)
└── app/
    └── listings/            # React frontend (optional)
        └── src/
            ├── App.js
            ├── Home.js
            ├── Archive.js
            ├── Post.js
            ├── Create.js
            └── config.js    # baseUrl = "http://localhost:5050"


# DevContainer & MongoDB Atlas

## DevContainer

- Open the repository in VS Code.  
- Use **“Dev Containers: Reopen in Container”**.  
- The container:
  - Installs server dependencies
  - Forwards ports **5050** (API) and **3000** (React)

## MongoDB Atlas

1. Create a free cluster on MongoDB Atlas.  
2. Load the **Sample Dataset** and use `sample_training.posts`.  
3. In `server/.env` (not committed), configure:

   ```env
   ATLAS_URI=mongodb+srv://<username>:<password>@cluster0.XXXX.mongodb.net/sample_training?retryWrites=true&w=majority&appName=Cluster0
   PORT=5050
````

---

## Running the Backend (Inside DevContainer)

From the DevContainer terminal:

```bash
cd /workspaces/mongodb-express-rest-api-example/server
npm install        # first time only
npm run dev
```

The server connects to MongoDB Atlas and listens on:

* `http://localhost:5050`

---

## REST API Endpoints

All routes are under `/posts`:

### Create

* `POST /posts` – create a new blog post

### Read

* `GET /posts` – list up to 50 posts
* `GET /posts/latest` – return the 3 most recent posts
* `GET /posts/:id` – return a single post by `_id`

### Update

* `PUT /posts/:id` – update an existing post
* `PATCH /posts/comment/:id` – add a comment to a post

### Delete

* `DELETE /posts/:id` – delete a post by `_id`

All endpoints were tested from **inside the DevContainer** using `curl`.

---

## Frontend (Optional)

The React frontend lives in `app/listings` and consumes the `/posts` API.

To run it (inside DevContainer):

```bash
cd /workspaces/mongodb-express-rest-api-example/app/listings
npm install        # first time only
npm start
```

* Frontend: `http://localhost:3000`

`Home.js` calls `GET /posts/latest` and displays the latest posts, including posts created/updated via the API.

---

## Screenshots (DevContainer + CRUD + Frontend)

> All screenshots were captured from inside the DevContainer and browser while working on this lab.
> Image files are stored in the `Screenshots/` folder.

### 1. DevContainer + GET `/posts/latest`

VS Code running in the DevContainer, with the terminal at
`/workspaces/mongodb-express-rest-api-example` and a `curl` request to `/posts/latest`.

![DevContainer and GET /posts/latest](Screenshots/GET.png)

---

### 2. Initial React Frontend – Sample Latest Posts

React app at `http://localhost:3000` showing the initial **“Latest Posts”** from the sample dataset.

![Initial React frontend latest posts](Screenshots/Latest%20posts.png)

---

### 3. Create (POST) + Frontend After Create

Creating a new post from inside the DevContainer using `POST /posts`
(the response includes `insertedId` for the new document):

![POST /posts from DevContainer](Screenshots/POST.png)

React frontend refreshed, now showing **My DevContainer Blog Post** from the API:

![Frontend after POST](Screenshots/POST%20front-end.png)

---

### 4. Update (PUT) + Frontend After Update

Updating the blog post using `PUT /posts/:id`
(response shows `matchedCount: 1` and `modifiedCount: 1`):

![PUT /posts/](Screenshots/UPDATE%20POST.png)

React frontend refreshed again, showing **My Updated DevContainer Blog Post**:

![Frontend after update](Screenshots/UPDATED%20POST%20front-end.png)

---

### 5. Read Single (GET by ID)

Fetching the updated post by its `_id` using `GET /posts/:id`.

![GET /posts/](Screenshots/Read%20\(GET\).png)

---

### 6. Delete (DELETE) + Not Found

Deleting the post using `DELETE /posts/:id`, then confirming it by calling `GET /posts/:id`
and receiving `"Not found"` from the API.

![DELETE /posts/ and Not found](Screenshots/DELETE.png)