const findTheOldest = function (people) {
  return people.sort((a, b) => getAge(b) - getAge(a))[0];
};

function getAge(person) {
  if (!person.yearOfDeath) {
    const currDate = new Date();
    return currDate.getFullYear() - person.yearOfBirth;
  }
  return person.yearOfDeath - person.yearOfBirth;
}

// Do not edit below this line
module.exports = findTheOldest;
