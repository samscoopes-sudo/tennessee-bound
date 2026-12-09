// Generate the standing QR PNG for tennesseebound.it.com
import QRCode from "qrcode";
import fs from "node:fs";

const url = "https://tennesseebound.it.com";
const out = "public/tn/qr.png";
await QRCode.toFile(out, url, {
  errorCorrectionLevel: "M",
  margin: 1,
  width: 360,
  color: { dark: "#0E1726", light: "#F4F1EA" },
});
console.log("QR written:", out, fs.statSync(out).size, "bytes");
