const reverseString = function (string) {
  let stringArr = [];
  for (let i = string.length; i >= 0; i--) {
    stringArr.push(string.charAt(i));
  }
  return stringArr.join("");
};
// Do not edit below this line
module.exports = reverseString;
