import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const artifacts = path.resolve(root, process.env.ATELIER_ARTIFACTS_DIR || "artifacts");
const derived = path.join(artifacts, "native-derived");
const archive = path.join(artifacts, "AtelierPiano.xcarchive");
const payload = path.join(artifacts, "Payload");
const ipa = path.join(artifacts, "AtelierPiano-unsigned.ipa");

mkdirSync(artifacts, { recursive: true });
rmSync(archive, { recursive: true, force: true });
rmSync(payload, { recursive: true, force: true });
rmSync(ipa, { force: true });

execFileSync(
  "xcodebuild",
  [
    "-project",
    "ios/App/App.xcodeproj",
    "-scheme",
    "App",
    "-sdk",
    "iphoneos",
    "-configuration",
    "Release",
    "-derivedDataPath",
    derived,
    "-archivePath",
    archive,
    "archive",
    "CODE_SIGNING_ALLOWED=NO",
    "CODE_SIGNING_REQUIRED=NO",
    'CODE_SIGN_IDENTITY=',
  ],
  { cwd: root, stdio: "inherit" },
);

const app = path.join(archive, "Products", "Applications", "App.app");
if (!existsSync(app)) throw new Error("Archive iOS introuvable après la compilation.");
mkdirSync(payload, { recursive: true });
cpSync(app, path.join(payload, "AtelierPiano.app"), { recursive: true });
execFileSync("ditto", ["-c", "-k", "--sequesterRsrc", "--keepParent", payload, ipa], {
  cwd: artifacts,
  stdio: "inherit",
});
rmSync(payload, { recursive: true, force: true });
console.log(`IPA non signée créée : ${ipa}`);
console.log("Importez-la dans IPAForge pour la signer avec votre Apple ID gratuit et l’installer sur l’iPad.");
