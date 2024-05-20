import { IncidentTypes } from "@/types/database/incident-types";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function displayCurrentOrPreviousMonth(num) {
  const currentDate = new Date();
  currentDate.setMonth(currentDate.getMonth() - num);
  const month = currentDate.toLocaleString("fr-FR", { month: "long" });

  return month.charAt(0).toUpperCase() + month.slice(1);
}

export const chargesDetailsKeyMapping = {
  gas: "Gaz",
  garbage: "Ordures",
  heating: "Chauffage",
  janitor: "Gardien",
  elevator: "Ascenseur",
  internet: "Internet",
  hot_water: "Eau chaude",
  household: "Ménage",
  electricity: "Électricité",
  running_water: "Eau courante",
  maintenance_of_common_areas: "Entretien parties communes",
};

export const equipementKeyMapping = {
  intercom: "Interphone",
  letter_box: "Boîte aux lettres",
  separate_toilet: "Toilettes séparées",
  washing_machine: "Machine à laver",
  machine_connection: "Raccordement machine",
};

export const bedding = {
  sofa_bed: "Canapé lit",
  double_bed: "Lit double",
  single_bed: "Lit simple",
};

export const kitchen = {
  oven: "Four",
  plates: "Plaques",
  freezer: "Congélateur",
  microwave: "Micro-onde",
  dishwasher: "Lave vaisselle",
  refrigerator: "Réfrigérateur",
};

export const furnishings = {
  tv: "TV",
  desk: "Bureau",
  sofa: "Canapé",
  table: "Table",
  chairs: "Chaises",
  dressing_room: "Dressing",
};

export function formatDate(date) {
  const dateObj = new Date(date);
  const formattedDate = `${dateObj.getDate().toString().padStart(2, "0")}/${(dateObj.getMonth() + 1)
    .toString()
    .padStart(2, "0")}/${dateObj.getFullYear()}`;

  return formattedDate;
}

export function formatDateFromDbToInput(dateString) {
  if (!dateString) return "";

  // Assuming dateString is in ISO 8601 format '2023-11-13T00:00:00+00:00'
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-indexed in JavaScript
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// export function formatDateTimeFromDbToInput(datetime) {
//   const date = new Date(datetime);
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, "0");
//   const day = String(date.getDate()).padStart(2, "0");
//   const hours = String(date.getHours()).padStart(2, "0");
//   const minutes = String(date.getMinutes()).padStart(2, "0");

//   return `${year}-${month}-${day}T${hours}:${minutes}`;
// }
export function formatDateTimeFromDbToInput(datetime) {
  // console.log("formatDateTimeFromDbToInput -> datetime", datetime);
  // Assuming 'datetime' is in UTC format
  const date = new Date(datetime + "Z"); // Add 'Z' to indicate UTC time
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export function fromIncidentTypeToText(incidentType: IncidentTypes) {
  switch (incidentType) {
    case IncidentTypes.ADMINISTRATION:
      return "Administratif";
    case IncidentTypes.WATER_DAMAGE:
      return "Dégât des eaux";
    case IncidentTypes.ELECTRICITY_DAMAGE:
      return "Electricité";
    case IncidentTypes.MAINTENANCE:
      return "Entretien / Ménage";
    case IncidentTypes.APPLIANCE:
      return "Electroménager";
    case IncidentTypes.PLUMBING_DAMAGE:
      return "Plomberie";
    case IncidentTypes.HEATING_DAMAGE:
      return "Chauffage";
    case IncidentTypes.PAINT:
      return "Peinture";
    case IncidentTypes.KEY:
      return "Clé";
    case IncidentTypes.OTHER:
      return "Autre";
    default:
      return "";
  }
}

export const getURL = () => {
  let url =
    process?.env?.NEXT_PUBLIC_SITE_URL ?? // Set this to your site URL in production env.
    process?.env?.NEXT_PUBLIC_VERCEL_URL ?? // Automatically set by Vercel.
    "http://localhost:3000/";
  // Make sure to include `https://` when not localhost.
  url = url.includes("http") ? url : `https://${url}`;
  // Make sure to including trailing `/`.
  url = url.charAt(url.length - 1) === "/" ? url : `${url}/`;
  return url;
};

export function redirectSignedInUser(user, router) {
  console.log("redirectSignedInUser", user);
  if (user?.first_connection) {
    // * /user layout should handle the redirection to the corresponding onboarding page
    router.push("/user");
  } else if (user?.last_active_dashboard === "owner" && !user?.onboarding_completed) {
    router.push("/user/owner/onboarding/your-property");
  } else if (user?.last_active_dashboard === "owner" && user?.onboarding_completed) {
    router.push("/user/owner");
  } else if (user?.last_active_dashboard === "tenant") {
    router.push("/user/tenant");
  }
}

export function calculateAge(birthDateInput) {
  const birthDate = new Date(birthDateInput);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();

  // If the birth month hasn't occurred yet this year, or is this month but the day hasn't occurred yet, subtract 1 from the age.
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
}

export function formatYearMonth(yearMonth) {
  // French month names
  const months = {
    "01": "Janvier",
    "02": "Février",
    "03": "Mars",
    "04": "Avril",
    "05": "Mai",
    "06": "Juin",
    "07": "Juillet",
    "08": "Août",
    "09": "Septembre",
    "10": "Octobre",
    "11": "Novembre",
    "12": "Décembre",
  };

  const [year, month] = yearMonth.split("-");
  const shortYear = year.substring(2); // Get the last two digits of the year
  const monthName = months[month];

  return `${monthName} ${shortYear}`;
}

export function truncateSentence(sentence, maxLength) {
  if (sentence?.length <= maxLength) return sentence;

  return sentence?.substring(0, maxLength) + "…";
}

export function isPdf(file) {
  console.log("isPdf: ", file);
  return file?.toLowerCase().endsWith(".pdf");
}

export function generatePropertySlug(address, furnished) {
  const slug =
    "location-" +
    address
      // Convert to lowercase
      .toLowerCase()
      // Replace any sequence of spaces and/or commas with a single hyphen
      // Normalize string - removes accents
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\s,]+/g, "-")
      // Remove country names (assuming they're always one word at the end)
      .replace(/-\w+$/, "")
      // Trim leading and trailing hyphens
      .replace(/^-|-$/g, "");

  switch (furnished) {
    case PropertyStates.FURNISHED:
      return `${slug}-meublee`;
    case PropertyStates.NOT_FURNISHED:
      return `${slug}-non-meublee`;
    default:
      return slug;
  }
}

export function formatNumber(num) {
  if (Math.floor(num) !== num) {
    return parseFloat(num.toFixed(2));
  }
  return num;
}
