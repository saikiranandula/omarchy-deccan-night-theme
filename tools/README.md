# Wallpaper generator

`generate.mjs` recreates the wallpapers in `../backgrounds` from text prompts, so
you can regenerate a scene, change a prompt, or add your own. It calls the Vercel
AI Gateway image endpoint and writes into `../backgrounds`.

## Requirements

- Node.js 18 or newer (uses the built-in `fetch`)
- A Vercel AI Gateway API key: create one at https://vercel.com/dashboard under
  AI Gateway, API Keys
- ImageMagick (`magick` or `convert`) for JPEG conversion, optional but
  recommended: gpt-image-2 returns PNG bytes, and the script converts them to
  real JPEGs when ImageMagick is present

## Setup

Give the script your key in one of two ways.

Environment variable:

```bash
export AI_GATEWAY_API_KEY="vck_your_key_here"
```

Or a key file (the default path, kept outside any repo):

```bash
printf '%s' "vck_your_key_here" > ~/.config/omarchy/.deccan-gateway.key
chmod 600 ~/.config/omarchy/.deccan-gateway.key
```

## Use

```bash
# one scene
node tools/generate.mjs deccan-night-charminar

# all eight
node tools/generate.mjs all
```

Scene names match the files in `../backgrounds` (for example
`deccan-night-golkonda`). The full prompt for each scene is in `generate.mjs`.

## Options

| Variable | Default | Notes |
| --- | --- | --- |
| `MODEL` | `openai/gpt-image-2` | `bfl/flux-2-pro` is an alternative |
| `SIZE` | `1536x1024` | landscape size for the openai models |
| `KEYFILE` | `~/.config/omarchy/.deccan-gateway.key` | path to the key file |

## A note on the images

The wallpapers are AI-generated. Prompts steer each scene toward a real
Hyderabad landmark, food, or view, so the results resemble the real subject
without copying a specific photograph.
