# GET - read the current state

`GET` is the safe, side-effect-free verb. Use it to *read*.

```bash
curl http://localhost:8000/api/character
```

You should see a chunk of JSON describing the character's hair, face, accessories, clothing, body and more. Open the **Character Lab** tab to see this state visualised on the avatar.

The API also exposes narrower views - *sub-resources*. Each one returns just a slice of the state. Try them one at a time:

```bash
curl http://localhost:8000/api/character/hair
```

```bash
curl http://localhost:8000/api/character/face
```

```bash
curl http://localhost:8000/api/character/accessories
```

```bash
curl http://localhost:8000/api/character/clothing
```

`GET` requests never change anything, so it's safe to run them as often as you like.
