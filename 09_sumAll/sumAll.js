const sumAll = function (a, b) {
  if (typeof a != "number" || typeof b != "number") return "ERROR";
  if (a < 0 || b < 0) return "ERROR";
  if (!Number.isInteger(a) || !Number.isInteger(b)) return "ERROR";
  let first = a;
  let second = b;
  let arr = [];
  if (a > b) {
    first = b;
    second = a;
  }
  //arr.push(first);
  for (let i = first; i <= second; i++) {
    arr.push(i);
  }
  //arr.push(second);
  return arr.reduce((acc, current) => acc + current, 0);
};

// Do not edit below this line
module.exports = sumAll;
