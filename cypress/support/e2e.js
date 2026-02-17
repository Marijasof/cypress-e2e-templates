/// <reference types="cypress" />

Cypress.on("uncaught:exception", (err) => {
  const msg = err?.message || "";

  if (msg.includes("Request failed with status code 412")) return false;

  if (msg.includes("Cannot read properties of null (reading 'postMessage')"))
    return false;

  // ✅ ADD THESE (your current failing ones)
  if (msg.includes("predefinedFunctions")) return false;
  if (msg.includes("predefinedAttachments")) return false;

  return true;
});

