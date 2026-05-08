# POST - trigger an action

`POST` is the verb for "do something" that isn't a clean read or replace. Our `/interactions` collection is action-shaped: each `POST` fires a one-shot animation that flashes the character's eyes for ~700 ms then reverts.

```bash
curl -X POST http://localhost:8000/api/character/interactions \
  -H 'Content-Type: application/json' \
  -d '{"type":"wink"}'
```

Switch to the **Character Lab** tab quickly - one of the eyes will close briefly.

Available types: `wink`, `heart`, `dizzy`, `twitch`. Try a heart:

```bash
curl -X POST http://localhost:8000/api/character/interactions \
  -H 'Content-Type: application/json' \
  -d '{"type":"heart"}'
```

And a dizzy spin:

```bash
curl -X POST http://localhost:8000/api/character/interactions \
  -H 'Content-Type: application/json' \
  -d '{"type":"dizzy"}'
```

Unlike `PUT` and `DELETE`, `POST` is **not** idempotent - sending it twice fires the animation twice.

When you're done playing, reset everything:

```bash
curl -X DELETE http://localhost:8000/api/character
```

`DELETE /character` here means "reset to defaults" - a deliberate teaching choice rather than strict REST literalism.

That's the whole tour: **GET** to read, **PUT** to replace, **PATCH** to nudge, **DELETE** to remove or reset, **POST** to trigger.

---

### 🧪 Play further

Expand the **Character Lab** side pane (`›` on the left edge) for a clickable cheat-sheet of every endpoint, the multi-field PATCH presets (Pop star, Pirate, Doctor…), and a live curl preview of whatever you're about to send.

Then explore the **Swagger UI** tab - the auto-generated API docs let you discover and try every endpoint, including the few that aren't covered by these lessons. Have fun!
