# PUT / DELETE on collection items

Each accessory has its own URL. `PUT` sets a value; `DELETE` resets it to `"none"`.

Add round glasses:

```bash
curl -X PUT http://localhost:8000/api/character/accessories/glasses \
  -H 'Content-Type: application/json' \
  -d '{"value":"roundGlasses"}'
```

Flip to the **Character Lab** tab - the avatar should now be wearing round glasses.

Now take them off:

```bash
curl -X DELETE http://localhost:8000/api/character/accessories/glasses
```

The same pattern works for the other accessories. Hats sit best on **short** hair, so let's first switch the hair away from the afro we set in the last lesson - this is just a `PUT` of the whole `hair` sub-resource, exactly like before:

```bash
curl -X PUT http://localhost:8000/api/character/hair \
  -H 'Content-Type: application/json' \
  -d '{"color":"brown","style":"short"}'
```

Now try a turban:

```bash
curl -X PUT http://localhost:8000/api/character/accessories/hat \
  -H 'Content-Type: application/json' \
  -d '{"value":"turban"}'
```

And add a beard:

```bash
curl -X PUT http://localhost:8000/api/character/accessories/facialHair \
  -H 'Content-Type: application/json' \
  -d '{"value":"mediumBeard"}'
```

Both `PUT` and `DELETE` are **idempotent**: repeating the same request leaves the state unchanged.
