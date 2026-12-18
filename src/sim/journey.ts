import { ParkingSim } from "./engine";

// Datele parcursului ghidat. Stau separat de scena 3D pentru ca interfața DOM
// să le poată folosi fără a încărca three.js.

export const JOURNEY_BAY = 17; // B08
export const JOURNEY_PLATE = "PK 24 SIM";

/** Parcarea statică folosită de parcurs: aceeași stare la fiecare încărcare. */
export function makeJourneySim(): ParkingSim {
  const sim = new ParkingSim({ seed: 21, initialFill: 0.62 });
  const bay = sim.bays[JOURNEY_BAY];
  if (bay.car) {
    sim.cars = sim.cars.filter((c) => c.id !== bay.car);
    bay.car = 0;
    bay.status = "free";
  }
  return sim;
}

/** Ferestrele de progres ale evenimentelor — folosite și de interfața DOM. */
export const J = {
  scanIn: [0.062, 0.1],
  parked: [0.375, 0.845],
  scanOut: [0.936, 0.956],
} as const;
