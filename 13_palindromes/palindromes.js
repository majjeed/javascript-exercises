const palindromes = function (string) {
  let validCharacters = "qwertyuiopasdfghjklzxcvbnm1234567890";

  let cleanedString = string
    .toLowerCase()
    .split("")
    .filter((character) => validCharacters.includes(character))
    .join("");

  let revString = cleanedString.split("").reverse().join("");

  if (revString === cleanedString) {
    return true;
  } else {
    return false;
  }
};

// Do not edit below this line
module.exports = palindromes;
