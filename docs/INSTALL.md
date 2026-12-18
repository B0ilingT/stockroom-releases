# Installing Stockroom

Stockroom runs inside [Scriptable](https://scriptable.app), a free iPhone app for running scripts. You don't need a developer account or a computer.

## Install

1. Install **Scriptable** from the App Store.
2. On your iPhone, open **Install Stockroom.scriptable** from the release page and choose **Scriptable**. It adds a script called **Install Stockroom**.
3. Run **Install Stockroom**. It downloads Stockroom as a script called **stockroom** and offers to open it.
4. Delete the installer if you like. Stockroom updates itself from now on.

**Without the installer:** open `Stockroom.js` on the release page, tap **Raw**, select all and copy. In Scriptable tap **+**, paste, and name the script **stockroom**.

## Home Screen icon

Open Stockroom, then **Settings → Home Screen icon**:

1. **Save the icon** puts Stockroom's icon in Photos.
2. In the **Shortcuts** app, make a new shortcut with the **Run Script** action (from Scriptable), choose **stockroom**, and turn off **Show When Run**.
3. In the shortcut's details, tap **Add to Home Screen**, name it **Stockroom**, and pick the icon from Photos.

Keep the script's name as **stockroom**: that's how the shortcut and the installer find it.

## Updates

Stockroom checks the release page about twice a day and shows a card on Home when there's a new version. **Update now** installs it in place. Every version it replaces is kept in **Stockroom backups** in Scriptable's folder, and **Settings → Earlier versions** can switch back. Your data (`stockroom-data.json`) is a separate file that updates never touch.

## Your data

Everything is in Scriptable's own Documents folder on the phone:

| File | What |
|---|---|
| `stockroom-data.json` | Everything you've entered |
| `stockroom-data.backup.json` | A copy made each time Stockroom opens |
| `Stockroom photos/` | Full-size photos of your gear |
| `Stockroom backups/` | Earlier versions of the app itself |

Use **Settings → Export a backup** to keep a copy somewhere else, such as iCloud Drive.
