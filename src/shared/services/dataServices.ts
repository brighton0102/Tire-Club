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

export const vehicleService = {
  list: () => mockDelay(mockVehicles),
  get: (id: string) =>
    mockDelay(mockVehicles.find((vehicle) => vehicle.id === id) ?? null),
  checks: (vehicleId: string) =>
    mockDelay(mockChecks.filter((check) => check.vehicleId === vehicleId)),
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
