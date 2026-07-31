// Houses that own or show Ute's work. Used both by the homepage trust row and
// the /unternehmen page, so the two can never drift apart.
//
// Only add a house here once the sale or hanging actually happened — this is the
// page's strongest claim and the easiest one to lose credibility on.
export interface Reference {
  name: string;
  ort: string;
}

export const referenzen: Reference[] = [
  { name: "AMF Capital AG", ort: "Frankfurt" },
  { name: "Lume Boutique Hotel", ort: "Frankfurt" },
  { name: "Weingut Kruger Rumpf", ort: "Münster-Sarmsheim" },
  { name: "Gemeinde Waldalgesheim", ort: "Waldalgesheim" },
];
