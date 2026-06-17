import { mockDelay } from '../api/apiClient';
import {
  mockBranches,
  mockChecks,
  mockDeals,
  mockNotificationPreferences,
  mockProducts,
  mockTrips,
  mockVehicles,
} from '../mockData';

import type { Vehicle } from '../types/domain';

type CreateVehicleInput = {
  colour?: string;
  make?: string;
  mileage?: string;
  model?: string;
  registration?: string;
  year?: string;
};

const ADDED_VEHICLES_KEY = 'tyre-club-added-vehicles';
function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage);
}

function readAddedVehicles(): Vehicle[] {
  if (!canUseStorage()) {
    return [];
  }

  const raw = window.localStorage.getItem(ADDED_VEHICLES_KEY);

  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as Vehicle[];
  } catch {
    return [];
  }
}

function writeAddedVehicles(vehicles: Vehicle[]) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(ADDED_VEHICLES_KEY, JSON.stringify(vehicles));
}

function parseMileage(value?: string) {
  const parsed = Number.parseInt(value?.replace(/\D/g, '') ?? '', 10);

  return Number.isFinite(parsed) ? parsed : 84320;
}

function parseYear(value?: string) {
  const parsed = Number.parseInt(value ?? '', 10);

  return Number.isFinite(parsed) ? parsed : 2021;
}

export const vehicleService = {
  list: () => mockDelay([...readAddedVehicles(), ...mockVehicles]),
  listAdded: () => mockDelay(readAddedVehicles()),
  listAddedSync: () => readAddedVehicles(),
  create: (input: CreateVehicleInput) => {
    const make = input.make?.trim() ?? '';
    const model = input.model?.trim() ?? '';
    const name = [make, model].filter(Boolean).join(' ') || 'New vehicle';
    const vehicle: Vehicle = {
      id: `local-${Date.now()}`,
      name,
      make,
      model,
      year: parseYear(input.year),
      registration: input.registration?.trim() || 'No plate',
      odometerKm: parseMileage(input.mileage),
      tyreSize: '265/65 R17',
      status: 'danger',
      nextService: 'Due in 18 days',
      complianceDue: 'Insurance expired',
      checksDue: 2,
    };
    const vehicles = [vehicle, ...readAddedVehicles()];

    writeAddedVehicles(vehicles);

    return mockDelay(vehicle);
  },
  get: (id: string) =>
    mockDelay(
      [...readAddedVehicles(), ...mockVehicles].find(
        (vehicle) => vehicle.id === id,
      ) ?? null,
    ),
  checks: (vehicleId: string) =>
    mockDelay(mockChecks.filter((check) => check.vehicleId === vehicleId)),
  hasHomeVehicles: () => readAddedVehicles().length > 0,
};

export const healthService = {
  list: () => mockDelay(mockChecks),
};

export const tripService = {
  list: () => mockDelay(mockTrips),
  get: (id: string) =>
    mockDelay(mockTrips.find((trip) => trip.id === id) ?? null),
};

export const dealService = {
  list: () => mockDelay(mockDeals),
};

export const branchService = {
  list: () => mockDelay(mockBranches),
};

export const productService = {
  list: () => mockDelay(mockProducts),
};

export const profileService = {
  notificationPreferences: () => mockDelay(mockNotificationPreferences),
};
