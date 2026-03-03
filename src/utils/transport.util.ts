export const getTransportRate = (distance: number): number => {
  if (distance > 500) return 1; // Aeroplane
  if (distance > 100) return 2; // Truck
  return 3; // Mini Van
};