/** Display form of a product's materials list: sentence case, proper names kept (Inconel, PH steel). */
export function materialLabel(material: string): string {
  return material.charAt(0).toUpperCase() + material.slice(1);
}
