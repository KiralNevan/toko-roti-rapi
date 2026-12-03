export type PackagePricing = {
  basePrice: number;
  quantity: number;
  includesPackaging: boolean;
  packagingPrice: number | null;
  includesDrink: boolean;
  drinkPrice: number | null;
  withDrink: boolean;
};

export type PackageEstimate = {
  unitPrice: number;
  subtotal: number;
  packagingTotal: number;
  drinkTotal: number;
  total: number;
};

export function estimatePackage(input: PackagePricing): PackageEstimate {
  const quantity = Math.max(1, Math.floor(input.quantity));
  const subtotal = input.basePrice * quantity;
  const packagingTotal =
    input.includesPackaging || input.packagingPrice === null
      ? 0
      : input.packagingPrice * quantity;
  const drinkTotal =
    !input.withDrink || input.includesDrink || input.drinkPrice === null
      ? 0
      : input.drinkPrice * quantity;

  const total = subtotal + packagingTotal + drinkTotal;

  return {
    unitPrice: Math.round(total / quantity),
    subtotal,
    packagingTotal,
    drinkTotal,
    total,
  };
}
