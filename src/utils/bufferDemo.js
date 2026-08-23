// ==============================
// BUFFER DEMO
// ==============================

const text = "Hello Notes App";

// Convert string → Buffer
const buffer = Buffer.from(text);

console.log("Original text:");
console.log(text);

console.log("\nBuffer:");
console.log(buffer);

console.log("\nBuffer length:");
console.log(buffer.length);

// Convert Buffer → String
const convertedText = buffer.toString();

console.log("\nConverted back to text:");
console.log(convertedText);