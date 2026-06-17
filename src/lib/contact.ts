export type ContactPayload = {
  name: string;
  phone: string;
  email?: string;
  address?: string;
  damageType: string;
  emergencyLevel: string;
  message: string;
  submittedAt: string;
};

export function validateContact(input: Partial<ContactPayload>): string[] {
  const errors: string[] = [];

  if (!input.name || input.name.trim().length < 2) {
    errors.push("Name is required.");
  }
  if (!input.phone || input.phone.replace(/\D/g, "").length < 10) {
    errors.push("A valid phone number is required.");
  }
  if (input.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
    errors.push("Email address is not valid.");
  }
  if (!input.damageType) {
    errors.push("Please select a damage type.");
  }
  if (!input.emergencyLevel) {
    errors.push("Please select an urgency level.");
  }

  return errors;
}
