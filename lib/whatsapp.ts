export const WHATSAPP_NUMBER = "971522031830";
export const WHATSAPP_DISPLAY = "+971 52 203 1830";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function createWhatsAppLink(message: string) {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const bookingMessages = {
  general:
    "Hello HomeSalon24, I would like to book a home beauty service.",
  service: (service: string) =>
    `Hello HomeSalon24, I would like to book the ${service} service. Please share the available times.`,
  package: (packageName: string) =>
    `Hello HomeSalon24, I am interested in the ${packageName}. Please send me the details.`,
  location: (location: string) =>
    `Hello HomeSalon24, I would like to book a home beauty service in ${location}.`,
  bookingBar: (service: string, location: string, dateTime: string) =>
    `Hello HomeSalon24, I would like to book ${service} in ${location} on ${dateTime}. Please confirm availability.`,
  fullBooking: (booking: {
    services: string[];
    persons: number;
    location: string;
    dateTime: string;
    total: string;
    name: string;
    phone: string;
    notes: string;
  }) =>
    [
      "Hello HomeSalon24, I would like to book:",
      ...booking.services.map((service) => `• ${service}`),
      "",
      `Name: ${booking.name}`,
      `Phone: ${booking.phone}`,
      `Persons: ${booking.persons}`,
      `Location: ${booking.location}`,
      `Date and time: ${booking.dateTime}`,
      booking.total ? `Estimated total: ${booking.total}` : null,
      booking.notes ? `Notes: ${booking.notes}` : null,
      "",
      "Please confirm availability.",
    ]
      .filter((line) => line !== null)
      .join("\n"),
  assistant:
    "Hello HomeSalon24, I need help choosing the right beauty service or package.",
  seo:
    "Hello HomeSalon24, I found you while searching for a ladies salon near me. I would like to book a home beauty service. My location is [location], and I am interested in [service].",
};
