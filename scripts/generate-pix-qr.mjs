import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import QRCode from "qrcode";
import { PIX_PAYLOAD } from "../js/payments.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "assets/images/pix-qr.svg");
const svg = await QRCode.toString(PIX_PAYLOAD, {
  type: "svg",
  errorCorrectionLevel: "M",
  margin: 3,
  color: { dark: "#101b2c", light: "#ffffff" },
  width: 320,
});
await mkdir(dirname(output), { recursive: true });
await writeFile(output, svg, "utf8");
const saved = await readFile(output, "utf8");
if (!saved.startsWith("<svg")) throw new Error("O QR Code PIX não foi gerado como SVG local.");
console.log(`QR Code PIX local gerado: ${output}`);
