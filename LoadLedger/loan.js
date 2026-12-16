const equipmentLedger = {
  1: {
    type: "PC",
    status: "CheckedOut",
    borrower: { name: "John Smith", email: "john@acme.org" },
    dueDate: "11/30/2025",
  },
  2: {
    type: "Laptop",
    status: "CheckedIn",
    borrower: { name: "", email: "" },
    dueDate: "",
  },
  3: {
    type: "Laptop",
    status: "CheckedOut",
    borrower: { name: "Jane Doe", email: "jane@acme.org" },
    dueDate: "10/31/2025",
  },
  4: {
    type: "iPad",
    status: "CheckedIn",
    borrower: { name: "", email: "" },
    dueDate: "",
  },
};

const checkoutDevice = (ledger, assetTag, borrower) => {
  // Deserialize and load the ledger
  const updatedLedger = loadLedger(serializeLedger(ledger));

  // Check if the assetTag exists in the ledger
  if (!updatedLedger[assetTag]) {
    return {
      ledger: updatedLedger,
      message: `${assetTag} not found`
    };
  }
  // Check if the device is already checked out
  if (updatedLedger[assetTag].status === "CheckedOut") {
    return {
      ledger: updatedLedger,
      message: `Already ${assetTag} checked out`,
    };
  }

  // Update the device status to CheckedOut and set borrower information
  updatedLedger[assetTag].status = "CheckedOut";
  updatedLedger[assetTag].borrower.name = borrower.name;
  updatedLedger[assetTag].borrower.email = borrower.email;

  return {
    ledger: updatedLedger,
    message: `Device ${assetTag} has been checked out to ${borrower.name}.`
  }
};

const checkinDevice = (ledger, assetTag) => {
   const updatedLedger = loadLedger(serializeLedger(ledger));

   if (!updatedLedger[assetTag]) {
    return {
      ledger: updatedLedger,
      message: `Asset tag ${assetTag} does not exist`
    };
   }
    updatedLedger[assetTag].status = "CheckedIn";
    updatedLedger[assetTag].borrower.name = "";
    updatedLedger[assetTag].borrower.email = "";
    updatedLedger[assetTag].dueDate = "";

  return {
    ledger: updatedLedger,
    message: `Device ${assetTag} has been checked in.`
  }
};

const listOverdueDevices = (ledger, today) => {
  const overDue = [];
  for (const dueDevices of Object.values(ledger)) {
    if (dueDevices.status === "CheckedOut" && dueDevices.dueDate < today) {
      overDue.push(dueDevices);
    }
  }

  return overDue;

};

const serializeLedger = (ledger) => {
  return JSON.stringify(ledger);
};

const loadLedger = (json) => {
  return JSON.parse(json);
};
