let s = "man";
console.log(btoa(s));
console.log(atob(btoa(s)));

let str = "Man";
let encoder = new TextEncoder(); // Converts to UTF-8
let bytes = encoder.encode(str); // Uint8Array of bytes

for (let byte of bytes) {
  console.log(byte.toString(2).padStart(8, "0"));
}
for (let i = 0; i < str.length; i++) {
  let code = str.charCodeAt(i); // Get ASCII / Unicode code
  let binary = code.toString(2).padStart(8, "0"); // Convert to binary
  console.log(`${str[i]} → ${binary}`);
}
