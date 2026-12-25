/**
  {
    "api": 1,
    "name": "Capitalize",
    "description": "Capitalizes the first letter of the text and lowercases the rest.",
    "author": "Community",
    "icon": "type",
    "tags": "ca,cap,capitalize,capitalization,sentence case"
  }
**/

function main(input) {
  const text = input.text;
  if (text.length === 0) return;

  const characters = Array.from(text.toLowerCase());
  characters[0] = characters[0].toUpperCase();
  input.text = characters.join('');
}
