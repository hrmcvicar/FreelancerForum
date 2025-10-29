/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function makeFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate =
    Math.floor(Math.random() * PRICE_RANGE.max - PRICE_RANGE.min + 1) +
    PRICE_RANGE.min;
  return { name, occupation, rate };
}

const freelancers = Array.from({ length: NUM_FREELANCERS }, makeFreelancer);
console.log(freelancers);

console.table(freelancers);

function averageRate(freelancers) {
  //sums all the rates
  //divides by 100
  //returns average
  if (freelancers.length === 0) return 0;
  const totalRate = freelancers.reduce(
    (sum, freelancer) => sum + freelancer.rate,
    0
  );
  return totalRate / freelancers.length;
}
console.log(averageRate(freelancers));
