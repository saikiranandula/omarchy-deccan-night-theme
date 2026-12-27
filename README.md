# Deccan Night

A dark Omarchy theme built around Hyderabad after dark. Eight wallpapers of the
city's monuments, skyline, and food under warm floodlights, with a palette taken
from those scenes: gold on deep indigo, with pearl-cream text.

Inspired by the [Japan Night](https://github.com/devgtv/omarchy-japan-night-theme)
theme.

![Deccan Night on an Omarchy desktop](preview.png)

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
legible behind terminal windows and text. Cycle between them with
`omarchy theme bg next`.

<table>
<tr>
  <td width="50%"><img src="backgrounds/deccan-night-charminar.jpg" alt="Charminar"><br><b>Charminar</b><br><sub>The four-arch monument floodlit in an open paved plaza</sub></td>
  <td width="50%"><img src="backgrounds/deccan-night-golkonda.jpg" alt="Golkonda Fort"><br><b>Golkonda Fort</b><br><sub>Ramparts climbing the hill under a star field</sub></td>
</tr>
<tr>
  <td><img src="backgrounds/deccan-night-qutub-tombs.jpg" alt="Qutub Shahi Tombs"><br><b>Qutub Shahi Tombs</b><br><sub>Domed mausoleums beside a still reflecting pool</sub></td>
  <td><img src="backgrounds/deccan-night-skyline.jpg" alt="Durgam Cheruvu bridge"><br><b>Durgam Cheruvu bridge</b><br><sub>The cable bridge and HITEC City towers over the lake</sub></td>
</tr>
<tr>
  <td><img src="backgrounds/deccan-night-chowmahalla.jpg" alt="Chowmahalla Palace"><br><b>Chowmahalla Palace</b><br><sub>The courtyard fountain lit warm gold</sub></td>
  <td><img src="backgrounds/deccan-night-buddha.jpg" alt="Hussain Sagar Buddha"><br><b>Hussain Sagar Buddha</b><br><sub>The lake statue glowing under the Milky Way</sub></td>
</tr>
<tr>
  <td><img src="backgrounds/deccan-night-irani-cafe.jpg" alt="Irani cafe"><br><b>Irani cafe</b><br><sub>Irani chai and an Osmania biscuit on a marble table</sub></td>
  <td><img src="backgrounds/deccan-night-biryani.jpg" alt="Hyderabadi feast"><br><b>Hyderabadi feast</b><br><sub>Dum biryani, seekh kebabs, and raita</sub></td>
</tr>
</table>

## What Omarchy themes from this

From `colors.toml`, Omarchy colors the terminals (Alacritty, Foot, Kitty,
Ghostty), Neovim, btop, GTK and Qt applications, and the Omarchy shell (bar,
widgets, notifications).

![Neovim, fastfetch, and btop in Deccan Night](screenshots/apps.png)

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
