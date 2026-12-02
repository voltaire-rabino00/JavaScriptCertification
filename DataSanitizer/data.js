
// Function declaration na tumatanggap ng isang log entry
// at listahan ng characters na kailangang palitan.
function sanitizeLog(entry, disallowedCharacters) {

  // Empty array kung saan ilalagay ang bawat processed character.
  let sanitize = [];

  // Iikot sa bawat character ng entry.
  for (let i = 0; i < entry.length; i++) {

    // Titingnan kung ang current character ay nasa disallowedCharacters.
    if (disallowedCharacters.includes(entry[i])) {

      // Kapag bawal ang character, "#" ang ilalagay.
      sanitize.push("#");

    } else {

      // Kapag hindi bawal, panatilihin ang original character.
      sanitize.push(entry[i]);
    }
  }

  // Pagsamahin ang lahat ng characters sa array
  // para maging isang string ulit.
  return sanitize.join("");
}


// Function declaration na nagpo-process ng maraming log entries.
function cleanLogs(logs, disallowedCharacters) {

  // Array na paglalagyan ng sanitized log entries.
  let clean = [];

  // Kabuuang bilang ng log entries.
  let entryCount = logs.length;

  // Counter ng mga log entries na na-sanitize.
  let sanitizedEntry = 0;

  // Counter ng mga informational log entries.
  let informationalEntry = 0;


  // Iikot sa bawat log entry sa logs array.
  for (let i = 0; i < logs.length; i++) {

    // CHECK 1: Hanapin kung may fatal marker ($).
    if (logs[i].includes("$")) {

      // Kapag may fatal marker, itigil agad ang function.
      return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    }


    // CHECK 2: Tingnan kung informational ang entry.
    // Ang "/" sa unang character ay nangangahulugang informational.
    if (logs[i][0] === "/") {

      // Dagdagan ang informational counter.
      informationalEntry++;

    } else {

      // CHECK 3: Ordinary log entry.
      // I-sanitize ito gamit ang sanitizeLog function.
      // Pagkatapos, ilagay ang result sa clean array.
      clean.push(sanitizeLog(logs[i], disallowedCharacters));

      // Dagdagan ang sanitized counter.
      sanitizedEntry++;
    }
  }
    console.log(clean);

  // Kapag natapos ang loop nang walang fatal marker,
  // ibalik ang summary gamit ang updated counters.
  return `Total Entry Count: ${entryCount}. Sanitized Entry Count: ${sanitizedEntry}. Informational Entry Count: ${informationalEntry}. Finished sanitizing logs.`;
}


// Sample data
const logs = [
  "DEBUG: Server started",
  "/System check passed",
  "ERROR: Database failed ",
  "/INFO: User logged in"
//   "CRITICAL: Server crashed $"
];

const disallowedCharacters = ["e", "E", "r"];

// Execute function
console.log(cleanLogs(logs, disallowedCharacters));