export const SERIAL_CHECK_URL =
  "https://airtek-warranty.onrender.com/serial/checkSerialNumber";

export type SerialCheckResult = "valid" | "invalid" | "server-error" | "busy";

export type SurgeProtectorLanguage = "en" | "fr";

export const surgeProtectorCopy = {
  en: {
    label: "Surge Protector Installed",
    yes: "Yes",
    no: "No",
    helper:
      "Installing a registered Surge Protector extends the parts warranty to 12 years (vs 10 years without one).",
    serialLabel: "Surge Protector Serial Number",
    required: "Surge Protector serial number is required.",
    invalid: "Invalid or Registered Serial Number.",
    serverError: "Server error",
    busy: "Server busy checking later",
    duplicate: "This serial number is already used on this registration.",
    installedSummary: "Surge Protector Installed",
    serialSummary: "Surge Protector Serial Number",
    partsWarranty: "Parts Warranty",
    yearsLabel: (years: number) => `${years} years`,
    yesNo: (installed: boolean) => (installed ? "Yes" : "No"),
    partsWarrantyTerm: (years: 10 | 12) =>
      years === 12
        ? "A warranty period of twelve (12) years on the compressor and all parts to the original registered owner."
        : "A warranty period of ten (10) years on the compressor and all parts to the original registered owner.",
  },
  fr: {
    label: "Protecteur de surtension installé",
    yes: "Oui",
    no: "Non",
    helper:
      "L'installation d'un protecteur de surtension enregistré prolonge la garantie des pièces à 12 ans (contre 10 ans sans protecteur).",
    serialLabel: "Numéro de série du protecteur de surtension",
    required: "Le numéro de série du protecteur de surtension est requis.",
    invalid: "Numéro de série invalide ou déjà enregistré.",
    serverError: "Erreur du serveur",
    busy: "Serveur occupé, veuillez réessayer plus tard",
    duplicate:
      "Ce numéro de série est déjà utilisé dans cet enregistrement.",
    installedSummary: "Protecteur de surtension installé",
    serialSummary: "Numéro de série du protecteur de surtension",
    partsWarranty: "Garantie des pièces",
    yearsLabel: (years: number) => `${years} ans`,
    yesNo: (installed: boolean) => (installed ? "Oui" : "Non"),
    partsWarrantyTerm: (years: 10 | 12) =>
      years === 12
        ? "Une période de garantie de douze (12) ans sur le compresseur et toutes les pièces pour le propriétaire initial enregistré."
        : "Une période de garantie de dix (10) ans sur le compresseur et toutes les pièces pour le propriétaire initial enregistré.",
  },
} as const;

export async function checkRegisteredSerialNumber(
  serialNumber: string
): Promise<SerialCheckResult> {
  try {
    const response = await fetch(SERIAL_CHECK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ serialNumber }),
    });

    if (!response.ok) {
      return "server-error";
    }

    const result = await response.json();
    return result.exists ? "valid" : "invalid";
  } catch (error) {
    console.error("Error checking serial number");
    return "busy";
  }
}

export function serialCheckMessage(
  result: SerialCheckResult,
  language: SurgeProtectorLanguage
): string {
  const copy = surgeProtectorCopy[language];
  if (result === "valid") return "";
  if (result === "invalid") return copy.invalid;
  if (result === "server-error") return copy.serverError;
  return copy.busy;
}

export function getPartsWarrantyYears(
  surgeProtectorInstalled?: boolean,
  partsWarrantyYears?: number | null
): 10 | 12 {
  if (partsWarrantyYears === 12 || partsWarrantyYears === 10) {
    return partsWarrantyYears;
  }
  return surgeProtectorInstalled ? 12 : 10;
}

export function buildWarrantyRegisterPayload<
  T extends {
    surgeProtectorInstalled?: boolean;
    surgeProtectorSerialNumber?: string;
  }
>(formData: T) {
  const surgeProtectorInstalled = Boolean(formData.surgeProtectorInstalled);
  return {
    ...formData,
    surgeProtectorInstalled,
    surgeProtectorSerialNumber: surgeProtectorInstalled
      ? (formData.surgeProtectorSerialNumber ?? "").trim()
      : "",
  };
}
