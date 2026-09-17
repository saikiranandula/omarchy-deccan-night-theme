# Deccan Night

A dark Omarchy theme built around Hyderabad after dark. Eight wallpapers of the
city's monuments, skyline, and food under warm floodlights, with a palette taken
from those scenes: gold on deep indigo, with pearl-cream text.

Inspired by the [Japan Night](https://github.com/devgtv/omarchy-japan-night-theme)
theme.

![Deccan Night wallpapers](preview.png)

## Install

```bash
omarchy theme install https://github.com/saikiranandula/omarchy-deccan-night-theme.git
```

Omarchy applies the theme after cloning it. To switch to it again later:

```bash
omarchy theme set deccan-night
```

## Palette

The palette is called Deccan Gold. Its values live in `colors.toml`, and Omarchy
generates the terminal, editor, and application configs from that one file.

| Role | Hex | Taken from |
| --- | --- | --- |
| Accent | `#c9a24b` | monument floodlight gold |
| Background | `#0e1626` | Deccan night sky |
| Foreground | `#e7dcc4` | pearl cream |
| Green | `#6f9c7a` | Qutub Shahi garden jade |

## Wallpapers

Eight scenes, all set at night, warm-lit, and empty of people so they stay
legible behind terminal windows and text:

| File | Scene |
| --- | --- |
| `deccan-night-charminar` | The four-arch Charminar floodlit in an open paved plaza |
| `deccan-night-golkonda` | Golkonda Fort ramparts climbing the hill under a star field |
| `deccan-night-qutub-tombs` | Qutub Shahi Tombs beside a still reflecting pool |
| `deccan-night-skyline` | The Durgam Cheruvu cable bridge and HITEC City towers over the lake |
| `deccan-night-chowmahalla` | Chowmahalla Palace courtyard and fountain |
| `deccan-night-buddha` | The Hussain Sagar Buddha statue on its lake island |
| `deccan-night-irani-cafe` | A glass of Irani chai and an Osmania biscuit on a marble table |
| `deccan-night-biryani` | Hyderabadi dum biryani, seekh kebabs, and raita |

Cycle between them:

```bash
omarchy theme bg next
```

## What Omarchy themes from this

From `colors.toml`, Omarchy colors the terminals (Alacritty, Foot, Kitty,
Ghostty), Neovim, btop, GTK and Qt applications, and the Omarchy shell (bar,
widgets, notifications).

## How the wallpapers were made

The wallpapers are generated with OpenAI's gpt-image-2 model through the Vercel
AI Gateway. The generator and the full prompt for each scene are in
[`tools/generate.mjs`](tools/generate.mjs), so you can regenerate a scene, edit a
prompt, or add your own. Setup is in [`tools/README.md`](tools/README.md). The
generator reads an API key from your environment or a key file kept outside the
repo; no key is committed here.

## License

MIT, see [`LICENSE`](LICENSE). This covers the theme files and the wallpapers.

## Credits

Built by Sai Kiran Nandula.
