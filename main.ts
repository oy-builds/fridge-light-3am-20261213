// The fridge light keeps receipts: it watched the whole 3 a.m. raid
// and knows exactly who gets blamed in the morning.
import { mkdirSync, writeFileSync } from "node:fs";

// Assemble the confession from its three beats — the theft, the
// excuse muttered over the shelf, and the innocent party framed.
const theft =
  "I lit your 3 a.m. raid on your roommate's labeled tiramisu";
const excuse = "'saving it from expiring'";
const framing =
  "and at breakfast you'll blame the dog, who has never once opened me.";

const line = [theft, excuse, framing].join(" — ");

// The contest caps a confession at 160 characters; fail loudly
// rather than ship an overlong one if the wording ever changes.
if (line.length > 160) {
  throw new Error(`line is ${line.length} characters, over the 160 cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
