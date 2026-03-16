# Tabs Backup - Safari Web Extension

## Option 1: If you have a Mac

Safari Web Extensions require Xcode to build and sign. Here's how to install:

1. **On your Mac**, open Xcode and create a new Safari Web Extension project
2. Copy the files from this folder (`manifest.json`, `background.js`, `popup.html`, `popup.js`) into the extension's `Resources` folder
3. Build and sign the extension in Xcode
4. Enable the extension on your iPad via Settings → Safari → Extensions

## Option 2: iPad-only (simpler alternative)

Since Safari extensions on iPad require a Mac to build, use this alternative:

### Use iCloud Tabs (built-in)
- Ensure iCloud Tabs is enabled: Settings → [Your Name] → iCloud → Safari
- Your open tabs automatically sync across devices
- Access them in Safari's tab switcher (bottom center icon)

### Or use a Bookmarklet approach
Create a bookmark in Safari with this as the URL:
```
javascript:(function(){var tabs=window.open('','_blank');tabs.document.write('<h3>Your Open Tabs</h3><pre>'+Array.from(window.parent.frames).map(f=>f.location.href).join('\n')+'</pre>');})();
```

This opens a page listing all tabs in other frames.

## Files in this extension

- `manifest.json` - Extension configuration
- `background.js` - Handles saving/restoring tabs
- `popup.html` - Extension popup UI
- `popup.js` - Popup logic