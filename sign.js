import jwt from "jsonwebtoken";
const payload = {
  sub: "1234567890",
  name: "John Doe",
};
const secret = "my_secret_key";
const token = jwt.sign(payload, secret, { algorithm: "HS256" });
console.log("Signed JWT:", token);

///
const signed = jwt.sign(payload, secret, {
  algorithm: "HS256",
  expiresIn: "1h",
});
console.log("Signed JWT with expiration:", signed);

const decoded = jwt.verify(signed, secret, { algorithms: ["HS256"] });
console.log("Decoded JWT:", decoded);
