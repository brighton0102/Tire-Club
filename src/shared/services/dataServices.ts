import { vehicleMockStore } from '../../features/vehicles/vehicleMockStore';
import { mockDelay } from '../api/apiClient';
import {
  mockBranches,
  mockDeals,
  mockNotificationPreferences,
  mockProducts,
  mockTrips,
} from '../mockData';

import type { AddVehicleValues } from '../../features/vehicles/schemas';

export const vehicleService = {
  checks: (vehicleId: string) =>
    mockDelay(vehicleMockStore.listChecks(vehicleId)),
  create: (input: AddVehicleValues) =>
    mockDelay(vehicleMockStore.createVehicle(input)),
  delete: (id: string) => mockDelay(vehicleMockStore.deleteVehicle(id)),
  get: (id: string) => mockDelay(vehicleMockStore.getVehicle(id)),
  hasHomeVehicles: () => vehicleMockStore.hasHomeVehicles(),
  list: () => mockDelay(vehicleMockStore.listVehicles()),
  listAdded: () => mockDelay(vehicleMockStore.listAddedVehicles()),
  listAddedSync: () => vehicleMockStore.listAddedVehicles(),
};

export const healthService = {
  list: () =>
    mockDelay(
      vehicleMockStore
        .listVehicles()
        .flatMap((vehicle) => vehicleMockStore.listChecks(vehicle.id)),
    ),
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
