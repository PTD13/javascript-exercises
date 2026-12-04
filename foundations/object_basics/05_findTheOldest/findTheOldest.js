function getAge(birth, death) {
    if (!death) {
        death = (new Date()).getFullYear();
    }
    return death - birth;
}

const findTheOldest = function(people) {
    return oldest = people.reduce((oldest ,person) => {
        const currentAge = getAge(person.yearOfBirth, person.yearOfDeath);
        const oldestAge = getAge(oldest.yearOfBirth, oldest.yearOfDeath);
        return currentAge > oldestAge ? person : oldest;
    });
};

// Do not edit below this line
module.exports = findTheOldest;
