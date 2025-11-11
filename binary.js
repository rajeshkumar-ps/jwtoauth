import crypto from "crypto";

const secret = "MySecretKey";
const message = "amount=1000&currency=USD";

const signature = crypto
  .createHmac("sha256", secret)
  .update(message)
  .digest("hex");

console.log("Signature:", signature);