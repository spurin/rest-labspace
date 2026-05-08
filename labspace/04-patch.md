# PATCH - change several things at once

`PATCH` is for **partial** updates. Send only the fields you want changed; everything you don't mention stays the same.

A small example - hair *and* eyes *and* clothing in one round-trip:

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":   {"color":"pink", "style":"long"},
    "face":   {"eyes":"heart", "mouth":"openSmile", "lashes":true},
    "clothing":{"color":"red", "graphic":"react"}
  }'
```

Switch to the **Character Lab** tab - pink hair, heart eyes, big smile, lashes, red top with a React logo.

Compared with `PUT /character/hair` (which replaces the whole hair sub-resource), `PATCH` lets you reach into many sub-resources in one round-trip.

> **Heads up:** a partial `PATCH` **does not reset** fields you don't include. If you turn `lashes: true` and then `PATCH` something unrelated, the lashes stay on. To get a clean state, use `DELETE /character` (covered after the next lesson).

---

## A handful of fully-formed personas

Each block below is a single `PATCH` that explicitly sets every field, so you can chain them and each one gives a clean look. Try them in any order.

### 🎤 Pop star

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":{"color":"pink","style":"long"},
    "face":{"skin":"light","eyes":"heart","eyebrows":"raised","mouth":"openSmile","lipColor":"pink","lashes":true,"mask":false,"faceMask":false,"faceMaskColor":"white"},
    "accessories":{"glasses":"none","hat":"none","hatColor":"black","facialHair":"none"},
    "clothing":{"type":"dress","color":"red","graphic":"none"},
    "body":"chest"
  }'
```

### 🧔 Hipster

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":{"color":"brown","style":"short"},
    "face":{"skin":"light","eyes":"squint","eyebrows":"serious","mouth":"lips","lipColor":"red","lashes":false,"mask":false,"faceMask":false,"faceMaskColor":"white"},
    "accessories":{"glasses":"roundGlasses","hat":"beanie","hatColor":"black","facialHair":"mediumBeard"},
    "clothing":{"type":"vneck","color":"blue","graphic":"none"},
    "body":"chest"
  }'
```

### 🏄 Surfer

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":{"color":"blonde","style":"long"},
    "face":{"skin":"yellow","eyes":"happy","eyebrows":"raised","mouth":"grin","lipColor":"red","lashes":false,"mask":false,"faceMask":false,"faceMaskColor":"white"},
    "accessories":{"glasses":"shades","hat":"none","hatColor":"black","facialHair":"stubble"},
    "clothing":{"type":"tankTop","color":"white","graphic":"react"},
    "body":"chest"
  }'
```

### 🦇 Goth

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":{"color":"black","style":"long"},
    "face":{"skin":"light","eyes":"simple","eyebrows":"angry","mouth":"serious","lipColor":"purple","lashes":false,"mask":false,"faceMask":false,"faceMaskColor":"black"},
    "accessories":{"glasses":"tinyGlasses","hat":"none","hatColor":"black","facialHair":"none"},
    "clothing":{"type":"shirt","color":"black","graphic":"none"},
    "body":"chest"
  }'
```

### 🏴‍☠️ Pirate

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":{"color":"black","style":"balding"},
    "face":{"skin":"light","eyes":"dizzy","eyebrows":"leftLowered","mouth":"open","lipColor":"red","lashes":false,"mask":false,"faceMask":false,"faceMaskColor":"white"},
    "accessories":{"glasses":"none","hat":"turban","hatColor":"red","facialHair":"mediumBeard"},
    "clothing":{"type":"shirt","color":"white","graphic":"none"},
    "body":"chest"
  }'
```

### 🩺 Doctor

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":{"color":"white","style":"short"},
    "face":{"skin":"light","eyes":"content","eyebrows":"raised","mouth":"lips","lipColor":"red","lashes":false,"mask":false,"faceMask":true,"faceMaskColor":"blue"},
    "accessories":{"glasses":"roundGlasses","hat":"none","hatColor":"black","facialHair":"none"},
    "clothing":{"type":"dressShirt","color":"white","graphic":"none"},
    "body":"chest"
  }'
```

### 🦹 Bandit

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":{"color":"black","style":"buzz"},
    "face":{"skin":"light","eyes":"leftTwitch","eyebrows":"angry","mouth":"open","lipColor":"red","lashes":false,"mask":true,"faceMask":false,"faceMaskColor":"white"},
    "accessories":{"glasses":"none","hat":"beanie","hatColor":"black","facialHair":"stubble"},
    "clothing":{"type":"shirt","color":"black","graphic":"none"},
    "body":"chest"
  }'
```

### 🧘 Yoga vibes

```bash
curl -X PATCH http://localhost:8000/api/character \
  -H 'Content-Type: application/json' \
  -d '{
    "hair":{"color":"brown","style":"bun"},
    "face":{"skin":"light","eyes":"content","eyebrows":"raised","mouth":"lips","lipColor":"red","lashes":true,"mask":false,"faceMask":false,"faceMaskColor":"white"},
    "accessories":{"glasses":"none","hat":"none","hatColor":"black","facialHair":"none"},
    "clothing":{"type":"tankTop","color":"green","graphic":"none"},
    "body":"chest"
  }'
```
