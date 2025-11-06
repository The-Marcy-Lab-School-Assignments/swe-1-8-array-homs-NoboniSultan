// find
const getUserById = (users, id) => {
  return users.find(user => user.id === id);
};

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex(food => food.name === "apple");
};

// reduce
const getSquaredTotal = (numbers) => {
  return numbers.reduce((total, num) => total + num * num, 0);
};

// every
const hasOnlyEvenNumbers = (numbers) => {
  if (numbers.length === 0) return false;
  return numbers.every(num => num % 2 === 0);
};

// some
const anyGreaterThan10 = (numbers) => {
  return numbers.some(num => num > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (numbers) => {
  return numbers.map(num => Math.round(num));
};

const onlyStrings = (values) => {
  return values.filter(item => typeof item === 'string');
};

const stringsToLength = (stringArray) => {
  return stringArray.map(word => word.length);
};

const totalGreaterThanGiven = (numberArray, comparisonValue) => {
  const total = numberArray.reduce((sum, currentNumber) => sum + currentNumber, 0);
  return total > comparisonValue;
};

const numberOfLongWords = (wordsArray) => {
  return wordsArray.filter(word => word.length > 4).length;
};

const numberOfCharacters = (text) => {
  return text.split("").reduce((count, char) => {
    if (!count[char]) {
      count[char] = 1;
    } else {
      count[char]++;
    }
    return count;
  }, {});
};

const removeJerkFromCompany = (employees) => {
  const jerkIndex = employees.findIndex(person => person.personality === "jerk");
  if (jerkIndex !== -1) {
    employees.splice(jerkIndex, 1);
  }
};

const chosenCoordinates = () => { };

// Sorting Functions
const sortWords = (wordsList) => {
  return wordsList.slice().sort((a, b) => a.localeCompare(b));
};

const sortNumbers = (numbersList) => {
  return numbersList.slice().sort((a, b) => a - b);
};

const sortNumbersBetter = () => { };

const sortUsersByOrder = (userList) => {
  return userList.slice().sort((a, b) => a.order - b.order);
};

const sortUsersByName = (userList) => {
  return userList.slice().sort((a, b) => a.name.localeCompare(b.name));
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
