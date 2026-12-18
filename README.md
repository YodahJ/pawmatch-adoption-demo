# PawCircle

A polished demo of an adoption matching experience powered by a gradient boosted
pet-adoption model. It lets judges explore pet and lifestyle preferences, then
shows ranked match cards.

## Run locally

Open `index.html` directly in a browser, or start a local server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Model context

The supplied model uses 19 features, including pet type, breed, gender, color,
state, vaccination, deworming, sterilization, health, age, maturity size, fur
length, quantity, fee, and photo/video counts.

This public demo is dependency-free and uses a transparent in-browser
demonstration scoring function for the interactive preview. It does not upload
or store user information.
