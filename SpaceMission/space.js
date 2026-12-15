const squad = [];

const firstAstronaut = {
  id: 1,
  name: "Andy",
  role: "Commander",
  isEVAEligible: true,
  priority: 3
};

// Creates a function for array and object
const addCrewMember = (crew, astronaut) => {
       // Iterate through the crew array
  for (let i = 0; i < crew.length; i++) {
      // If a crew member has the same ID, stop the function
    if (crew[i].id === astronaut.id) {
      console.log("Duplicate ID: " + astronaut.id);
      return;
    }
  }
    // Add the astronaut object to the crew array
  crew.push(astronaut);

}

addCrewMember(squad, firstAstronaut);


const remainingCrew = [
  { id: 2, name: "Bart", role: "Pilot", isEVAEligible: false, priority: 8 },
  { id: 3, name: "Caroline", role: "Engineer", isEVAEligible: true, priority: 4 },
  { id: 4, name: "Diego", role: "Scientist", isEVAEligible: false, priority: 1 },
  { id: 5, name: "Elise", role: "Medic", isEVAEligible: true, priority: 7 },
  { id: 6, name: "Felix", role: "Navigator", isEVAEligible: true, priority: 6 },
  { id: 7, name: "Gertrude", role: "Communications", isEVAEligible: false, priority: 4 },
  { id: 8, name: "Hank", role: "Mechanic", isEVAEligible: true, priority: 2 },
  { id: 9, name: "Irene", role: "Specialist", isEVAEligible: true, priority: 5 },
  { id: 10, name: "Joan", role: "Technician", isEVAEligible: false, priority: 1 },
]; 

// Add remaining crew members to the squad
for (const astronaut of remainingCrew) {
  addCrewMember(squad, astronaut);
}

// Function to swap crew members in the squad array
const swapCrewMembers = (crew, fromIndex, toIndex) => {
    // Check if the indices are valid
    if (fromIndex < 0 || fromIndex >= crew.length || toIndex < 0 || toIndex >= crew.length) {
        console.log("Invalid indices");
        return;
    }
    // Create a shallow copy of the crew array
    const updatedCrew = crew.slice();
    // Swap the crew members at the specified indices
    updatedCrew[toIndex] = updatedCrew.splice(fromIndex, 1, updatedCrew[toIndex])[0];
    return updatedCrew;
}
// swap crew members in the squad array
const updatedSquad = swapCrewMembers(squad, 2, 5);


// Bubble Sort function to sort the crew array by priority
const sortByPriorityDescending = (crew) => {
  // Loop through the crew array and compare the priority of each member
  for (let i = 0; i < crew.length - 1; i++) {
    // Loop through the crew array again to compare adjacent members
    for (let j = 0; j < crew.length - 1 - i; j++){
      // If the priority of the current member is less than the next member, swap them
      if(crew[j].priority < crew [j + 1].priority) {
        const temp = crew[j];
        crew[j] = crew[j + 1];
        crew[j + 1] = temp;
      }
    }
  }
}

// Function to get EVA ready crew members sorted by priority
const getEVAReadyCrew = (crew) => {
  const eligible = [];
  // Loop through the crew array and check if each member is eligible for EVA
  for (let i = 0; i < crew.length; i++) {
    if (crew[i].isEVAEligible) {
      eligible.push(crew[i]);
    }
  }  
  sortByPriorityDescending(eligible);
  return eligible;
}

// Get the EVA ready crew members from the updated squad and log their names
const EVAReadySquad = getEVAReadyCrew(updatedSquad);

// Function to chunk the crew array into smaller arrays of a specified size
const chunkCrew = (crew, size) => {
  if(size < 1) {
    console.log("Chunk size must be >= 1");
    return;
  }

  // Create an array to hold the chunks
  const chunks = [];
  // Loop through the crew array and slice it into chunks of the specified size
  for (let i = 0; i < crew.length; i += size) {
    chunks.push(crew.slice(i, i + size));
  }
  return chunks;
}

const EVAChunks = chunkCrew(EVAReadySquad, 3);

// Log the names of the crew members in each chunk
for (let i = 0; i < EVAChunks.length; i++) {
  console.log(`Chunk ${i + 1}:`);
  // Loop through each crew member in the chunk and log their name
  for (let j = 0; j < EVAChunks[i].length; j++) {
    console.log(`${EVAChunks[i][j].name}`);
  }
}
