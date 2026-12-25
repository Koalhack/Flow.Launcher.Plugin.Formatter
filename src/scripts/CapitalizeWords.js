/**
  {
    "api": 1,
    "name": "Capitalize Words",
    "description": "Capitalizes the first letter of each word and lowercases the rest.",
    "author": "Community",
    "icon": "type",
    "tags": "ca,cap,capitalize,capitalization,words,title case"
  }
**/

function main(input) {
  input.text = input.text
    .toLowerCase()
    .replace(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’]*/gu, word => {
      const characters = Array.from(word);
      characters[0] = characters[0].toUpperCase();
      return characters.join('');
    });
}
