# Fake Airplane Mode GNOME Extension

This extension hides your WiFi icon and displays an airplane mode icon instead, while keeping your internet connection active.

## Installation

1. **Copy the extension to GNOME extensions directory:**
   ```bash
   mkdir -p ~/.local/share/gnome-shell/extensions/
   cp -r fake-airplane-mode@extension ~/.local/share/gnome-shell/extensions/
   ```

2. **Restart GNOME Shell:**
   - On X11: Press `Alt + F2`, type `r`, and press Enter
   - On Wayland: Log out and log back in

3. **Enable the extension:**
   ```bash
   gnome-extensions enable fake-airplane-mode@extension
   ```

   Or use GNOME Extensions app (install with: `sudo apt install gnome-shell-extension-manager`)

## Features

- Hides the real WiFi/network indicator
- Shows a fake airplane mode icon in the top panel
- Keeps your internet connection fully active
- Can be toggled on/off from Extensions app

## Uploading to GNOME Extensions Website

To upload this extension to extensions.gnome.org:

1. **Create a zip file:**
   ```bash
   cd fake-airplane-mode@extension
   zip -r ../fake-airplane-mode.zip .
   ```

2. **Upload the zip file** to https://extensions.gnome.org/upload/

3. Make sure to read the Review Guidelines before submitting

## Uninstall

```bash
gnome-extensions disable fake-airplane-mode@extension
rm -rf ~/.local/share/gnome-shell/extensions/fake-airplane-mode@extension
```

## Compatibility

Tested on GNOME Shell versions 42-46 (Ubuntu 22.04+)
