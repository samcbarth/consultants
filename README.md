# HubSpot Independent

Static GitHub Pages site for `consultants.samcbarth.com`.

## Preview

```powershell
python -m http.server 8844
```

Open `http://localhost:8844/`.

## Hosting

GitHub Pages serves the `main` branch root. `CNAME` sets the custom domain.

DNS record:

| Type | Host | Data |
|---|---|---|
| CNAME | `consultants` | `samcbarth.github.io` |
