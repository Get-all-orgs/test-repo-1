"use strict";

// Amounts are nonnegative minor units in a three-letter currency.
function validateAmount(amount) {
  if (!amount || !Number.isSafeInteger(amount.minor) || amount.minor < 0) {
    throw new RangeError("Expected a nonnegative integer amount");
  }
  if (typeof amount.currency !== "string" || !/^[A-Z]{3}$/.test(amount.currency)) {
    throw new TypeError("Expected a currency code");
  }
}

// Keep the total in the original currency. This operation cannot exchange money.
function combineInvoiceAmounts(current, incoming) {
  validateAmount(current);
  validateAmount(incoming);
  const minor = current.minor + incoming.minor;
  if (!Number.isSafeInteger(minor)) throw new RangeError("Amount too large");
  return { minor, currency: current.currency };
}

module.exports = { combineInvoiceAmounts };
