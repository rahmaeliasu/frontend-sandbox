const dob = 1999;

function calculateAge(dateOfBirth) {
    const currentYear = 2025;
    const age = currentYear - dateOfBirth;
    return age;
}

console.log("The age of the person born in the year " + dob + " is " + calculateAge(dob) + ".");
