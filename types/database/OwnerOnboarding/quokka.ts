import * as http from "http";
const server = http.createServer((_req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end("Hello, World!\n");
});
const port = 3000;
const hostname = "0.0.0.0";
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

enum PropertyStates {
  FURNISHED = "Meublé",
  NOT_FURNISHED = "Non meublé",
  UNKNOWN = "Je ne sais pas",
}

function generatePropertySlug(address, furnished) {
  const slug =
    "location-" +
    address
      // Convert to lowercase
      .toLowerCase()
      // Replace any sequence of spaces and/or commas with a single hyphen
      .replace(/[\s,]+/g, "-")
      // Remove all numbers
      .replace(/[0-9]/g, "")
      // Remove country names (assuming they're always one word at the end)
      .replace(/-\w+$/, "")
      // Trim leading and trailing hyphens
      .replace(/^-|-$/g, "");

  switch (furnished) {
    case PropertyStates.FURNISHED:
      return `${slug}-meublee`;
    case PropertyStates.NOT_FURNISHED:
      return `${slug}-non-meublee`;
    default:
      return slug;
  }
}

generatePropertySlug("4 Quai du Canal, 93200 Saint-Denis, France", "Non meublé");
