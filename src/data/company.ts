// The lender's regulated details. They appear in the intro, the About panel, the complaints
// dialog, the footer and the structured data, so they live in one place and cannot drift apart.

export const LENDER = {
  name: "BZ Finance Limited",
  regulator: "Securities and Exchange Commission of Pakistan",
  regulatorShort: "SECP",
  licenceNo: "SECP/LD/201/BZFL/2025",
  address: "No. 317-318, The Plaza, Plot No. G-7, KDA Scheme 5, Khayaban-e-Iqbal, Block 9, Clifton, Karachi, Pakistan",
  postal: {
    streetAddress: "No. 317-318, The Plaza, Plot No. G-7, KDA Scheme 5, Khayaban-e-Iqbal, Block 9, Clifton",
    addressLocality: "Karachi",
    addressCountry: "PK",
  },
} as const;

export const BOARD = [
  { name: "Hamza Jawaid", role: "Director" },
  { name: "Immad Aslam", role: "Chief Executive Officer" },
  { name: "Ayesha Leghari", role: "Independent Director" },
] as const;

export const COMPLAINTS = {
  email: "info@bz-finance.com",
  phoneDisplay: "0327-1229227",
  phoneE164: "+923271229227",
  acknowledgeDays: 7,
  resolveDays: 14,
  regulatorDeskUrl: "https://sdms.secp.gov.pk",
  regulatorDeskLabel: "sdms.secp.gov.pk",
} as const;
