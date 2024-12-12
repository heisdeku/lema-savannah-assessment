import { Address } from "./types";

export const validateAddress = (address: Partial<Address>): boolean => {
  // Basic validation rules
  if (!address) return false;

  // Validate required fields
  const requiredFields: (keyof Address)[] = [
    "street",
    "city",
    "state",
    "zipcode",
  ];
  for (const field of requiredFields) {
    if (!address[field] || address[field] === "") {
      return false;
    }
  }
  const zipcodeRegex = /^\d{5}(-\d{4})?$/;
  if (address.zipcode && !zipcodeRegex.test(address.zipcode)) {
    return false;
  }

  return true;
};
