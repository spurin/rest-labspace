# Welcome 👋

Hi! This Labspace is a hands-on playground for getting comfortable with **REST APIs** - the contract style most of the modern web is built on. Most banking apps, social feeds, smart-home gadgets and ride-share apps on your phone talk to their servers using REST.

By the end of these short lessons you'll know how to **read**, **replace**, **partially update**, **delete** and **trigger actions** on a real running API - and watch a friendly character react to every change you make.

By **James Spurin**.

---

## What's around you

This window has three browser tabs at the top, each one a piece of the lab. Take a moment to get the lay of the land.

### 💻 IDE

The first tab is the **IDE** - a full VS Code editor running in your browser, with a built-in terminal. This is your home base. You'll:

- Read the lessons in this tutorial pane.
- Copy the curl command from each lesson.
- Open a terminal in the IDE (`View → Terminal`, or press `` Ctrl+` ``).
- Paste the curl, press Enter, then flip to the **Character Lab** tab to see what changed.

You don't need to install anything. The terminal is already inside the Labspace, networked to all the other services.

### 🎭 Character Lab

The second tab is the **Character Lab** - a live mirror of the API's state. Whatever colour the character's hair is, whatever they're wearing, whether they're winking - all of that comes from the API. Send the API a request and the Character Lab updates within a few hundred milliseconds.

The Character Lab also has an **optional side pane** with clickable buttons for every endpoint, multi-field PATCH presets ("Pop star", "Pirate", "Doctor"…), and a live curl preview. The side pane starts collapsed - click the small `›` tab on the left edge to slide it open if you want a UI-driven cheat-sheet. For these lessons you don't strictly need it; the IDE terminal is where you'll do most of the work.

### 📜 Swagger UI

The third tab is **Swagger UI** - the auto-generated API documentation page. FastAPI built this for free from our route definitions; it lists every endpoint, every parameter, every example payload, and lets you try requests directly from the browser. After you've done a few lessons, this is a great way to explore everything else the API can do.

---

## What's behind the scenes

Two small services power the lab:

- **`backend`** - a Python FastAPI service holding the character's state in memory and answering HTTP requests on port `8000`. This is what you're sending curls *to*.
- **`frontend`** - a React app that reads the state and draws the character on port `3031`. This is the Character Lab tab.

Both run as Docker containers next to your IDE. When you change something via the API, the frontend polls and the picture updates - that's it, no magic.

---

## A 30-second sanity check

Open the **IDE** tab, then open a terminal (`View → Terminal`). You should see a prompt like:

```
coder@xxxx:~/project$
```

Run this - it's a safe **GET** request that just reads the current state:

```bash
curl http://localhost:8000/api/character
```

You should see a chunk of JSON come back describing the character's hair, face, accessories, clothing and body. If you see that, you're set!

Now flip to the **Character Lab** tab; you should see the character matching the JSON you just read.

---

## What's next

Click **Next** in this tutorial pane to start with the first verb: **GET**. Then we'll move through PUT, PATCH, DELETE and POST.

There's no wrong way to play. Try odd inputs, send malformed bodies, see how the API responds. Every API in the world responds to bad input *somehow*; reading those responses is half the skill of working with them.

Have fun!
