export interface Destination {
  id: string;
  name: string;
  country: string;
  category: string;
  pricePerNight: number;
  rating: number;
  maxTravelers: number;
}

export interface TripItem {
  destinationId: string;
  name: string;
  pricePerNight: number;
  nights: number;
  travelers: number;
}
