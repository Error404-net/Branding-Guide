# ERROR404.NET · Gravatar

[Preview and download](https://branding.error404.net/#gravatar) · [Gravatar editor](https://gravatar.com/profile/avatars)

## Avatars

| Asset | Use |
| --- | --- |
| `avatar-logo-color-1024.png` | Default on the guide: canonical multicolor Libra **Logo with `4Ø4`** on Arcade indigo (`#231451`) |
| `avatar-logo-night-1024.png` | White monochrome **Logo with `4Ø4`** on Arcade indigo |
| `avatar-logo-daylight-1024.png` | Black monochrome **Logo with `4Ø4`** on white |
| `avatar-color-1024.png` | Icon-only multicolor Libra symbol on Arcade indigo |
| `avatar-night-1024.png` | Icon-only light monochrome symbol on Arcade indigo |
| `avatar-daylight-1024.png` | Icon-only dark monochrome symbol on white |
| `profile-background-1920x1080.png` | Optional profile background; preview cropping in Gravatar |

The square PNGs have opaque backgrounds and generous padding for circle crops.
SVG companions are editable source assets; upload the PNGs to Gravatar. Background
dimensions are our export size, not a required Gravatar size. Keep the existing
crop padding when uploading.

**Brand note.** The Logo variants (with `4Ø4`) are provided at 1024 px by explicit
request. `BRAND.md` still recommends the **Icon** (no `4Ø4`) for avatar slots
displayed under 128 px; pick an `avatar-{color,night,daylight}-1024.png` file for
those placements.

## Arcade background banners

`banners/banner-arcade-{W}x{H}.png` (plus `.svg` source) uses the arcade reference
photo `arcade_inspired_backgroundjpg.jpg`, cover-cropped to each size with an
Arcade indigo scrim (`#231451` at 72%) and the canonical multicolor `4Ø4` Logo on
the right. The left stays clear for platform profile photos and UI.

| Size | Target |
| --- | --- |
| `1584 × 396` | LinkedIn personal cover |
| `1128 × 191` | LinkedIn company banner |
| `1500 × 500` | X / Twitter header |
| `1640 × 624` | Facebook cover |
| `2560 × 1440` | YouTube channel banner |
| `960 × 540` | Discord server banner |
| `1920 × 1080` | Discord invite splash / general 16:9 |
| `1920 × 640` | Wide banner |
| `1200 × 400` | General banner |
| `1280 × 720` | 16:9 banner |
| `1000 × 300` | Compact banner |

## Apply to Gravatar

1. Download an avatar from the guide or this folder.
2. Sign in to Gravatar and open the avatar editor.
3. Upload the PNG, review the crop, and assign it to your verified email address.
4. Choose a G rating for these general-audience brand marks.
5. If desired, apply the background or a banner in your profile design settings and review the crop.

The guide provides files and previews; it does not sign in to or update your account.
Gravatar-enabled services may take up to 24 hours to refresh. A GitHub repository
update does not change your GitHub account photo.

Reference: [Gravatar support](https://support.gravatar.com/basic/).

## Rebuild

With Node.js and Puppeteer installed, run `node gravatar/build-assets.cjs` from
this repository. The script reads the canonical Logo and Icon SVGs plus the arcade
reference photo and regenerates all avatar and banner SVG/PNG companions using
Chromium. Set `CHROME_PATH` if Puppeteer cannot find its bundled Chrome. Keep the
generated files committed so GitHub Pages needs no build step.
