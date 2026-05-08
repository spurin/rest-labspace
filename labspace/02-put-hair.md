# PUT - replace a sub-resource

`PUT` replaces an entire resource at the given URL. You're saying "the hair *is now this*." For our `/character/hair` resource that means **both** `color` and `style` are sent together.

```bash
curl -X PUT http://localhost:8000/api/character/hair \
  -H 'Content-Type: application/json' \
  -d '{"color":"blue","style":"afro"}'
```

The response body contains the full character with the new hair. Switch to the **Character Lab** tab - the hair turns blue and afro-shaped.

Available colours: `blonde`, `orange`, `black`, `white`, `brown`, `blue`, `pink`.
Available styles: `none`, `long`, `bun`, `short`, `pixie`, `balding`, `buzz`, `afro`, `bob`.

`PUT` is **idempotent**: running the same request again leaves the world in the same state.
