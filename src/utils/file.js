import fs from "fs/promises";

export async function readJSON(filePath) {
  try {
    const data = await fs.readFile(filePath, "utf-8");

    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading JSON file:", error.message);
    throw error;
  }
}

export async function writeJSON(filePath, data) {
  try {
    await fs.writeFile(
      filePath,
      JSON.stringify(data, null, 2),
      "utf-8"
    );
  } catch (error) {
    console.error("Error writing JSON file:", error.message);
    throw error;
  }
}