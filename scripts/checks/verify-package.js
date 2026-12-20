// Cross-packaging needs the destination's optional Koffi dependency too.
const { existsSync } = require("node:fs");
const { join } = require("node:path");
const { verifySources } = require("./verify-sources");
module.exports = async ({
  appOutDir,
  electronPlatformName,
  arch,
  packager,
}) => {
  const cpu = require("builder-util").Arch[arch];
  const root =
    electronPlatformName === "darwin"
      ? join(
          appOutDir,
          packager.appInfo.productFilename + ".app",
          "Contents",
          "Resources",
        )
      : join(appOutDir, "resources");
  const entries = verifySources(
    join(root, "app.asar"),
    packager.projectDir,
    electronPlatformName === "linux"
      ? ["assets/icon.png", "packaging/omarchy/opensky.lua"]
      : [],
  );
  const extra = entries.find(
    (s) => !/^\/(src|assets|node_modules|package\.json)(\/|$)/.test(s),
  );
  if (extra || !entries.includes("/src/main/main.js"))
    throw Error(
      "Unexpected package contents: " + (extra || "missing src/main/main.js"),
    );
  const buildTool = entries.find((s) =>
    /\/node_modules\/(?:@electron\/asar|electron-builder|electron-winstaller|glob)\/package\.json$/.test(
      s,
    ),
  );
  if (buildTool)
    throw Error("Unexpected build dependency in app: " + buildTool);
  for (const file of [
    "/src/main/bar-bounds.js",
    "/src/ai/gateway-url.js",
    "/src/ai/chat-stream.js",
    "/src/desktop/controls/worker.js",
    "/src/windows/review/review-preload.js",
    "/src/windows/review/review.html",
    "/src/windows/review/review.css",
    "/src/windows/setup/setup.html",
    "/src/windows/setup/setup-preload.js",
    "/src/windows/helper/helper.html",
    "/src/windows/coach/coach.html",
    "/src/windows/menu/menu.html",
    "/src/windows/menu/menu-preload.js",
    "/src/ui/tokens.css",
    "/src/platform/mac/controls.js",
    "/src/platform/linux/controls.js",
    "/src/platform/windows/controls.js",
    "/src/desktop/label-worker.js",
    "/node_modules/tesseract-wasm/dist/tesseract-core.wasm",
    "/node_modules/tesseract-wasm/dist/tesseract-core-fallback.wasm",
    "/node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz",
  ]) {
    if (!entries.includes(file))
      throw Error("Missing application file: " + file);
  }
  if (electronPlatformName === "linux") {
    if (!existsSync(join(root, "app.asar.unpacked", "src", "platform", "linux", "gnome-portal.py")))
      throw Error(
        "The GNOME desktop portal helper must be available to Python.",
      );
    return;
  }
  // Pragon Cryopod ships without the bundled whisper and llama servers: voice goes
  // straight to the live AI, and Windows speech handles Hey Cryopod.
  const name = "koffi-" + electronPlatformName + "-" + cpu;
  if (
    !existsSync(
      join(
        root,
        "app.asar.unpacked",
        "node_modules",
        "@koromix",
        name,
        electronPlatformName + "_" + cpu,
        "koffi.node",
      ),
    )
  )
    throw Error(
      "Missing " +
        name +
        ". Install dependencies on the target platform before packaging.",
    );
};
