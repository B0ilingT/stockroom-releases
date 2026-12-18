// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: download;

// Install Stockroom: run this once. It downloads the app, saves it as "stockroom" next to this script and opens it.
// After that Stockroom updates itself (Settings → Check for updates, and a card on Home when one is ready).
const RELEASES = "https://raw.githubusercontent.com/B0ilingT/stockroom-releases/main/";
const NAME = "stockroom";          // script name: a Home Screen shortcut runs it by this name
const FILE = "Stockroom.js";       // file in the release folder

async function say(title, message, buttons) {
  const a = new Alert(); a.title = title; a.message = message;
  for (const b of buttons || ["OK"]) a.addAction(b);
  return a.presentAlert();
}

const sfm = module.filename.indexOf("/Mobile Documents/") >= 0 ? FileManager.iCloud() : FileManager.local();
const target = sfm.joinPath(sfm.documentsDirectory(), NAME + ".js");
let go = 0;
if (sfm.fileExists(target)) go = await say("Stockroom is already installed", "Download the latest version over it? Your cameras, lenses and film aren't touched.", ["Update it", "Cancel"]);
if (go === 0) {
  const r = new Request(RELEASES + FILE + "?t=" + Date.now()); r.timeoutInterval = 30;
  let code = null;
  try { code = await r.loadString(); } catch (e) {}
  const ok = code && r.response && r.response.statusCode === 200 && /^\/\/ Variables used by Scriptable/.test(code) && code.indexOf("const HTML = ") > 0;
  if (!ok) {
    await say("Couldn't download Stockroom", "Check you're online and try again.");
  } else {
    sfm.writeString(target, code);
    const v = (code.match(/APP_VERSION = "([\d.]+)"/) || [])[1] || "";
    const pick = await say("Stockroom " + v + " is installed", "Open it now. You can delete this installer afterwards.", ["Open Stockroom", "Later"]);
    if (pick === 0) Safari.open(URLScheme.forRunningScript().replace(/run\/.*$/, "run/" + encodeURIComponent(NAME)));
  }
}
Script.complete();
