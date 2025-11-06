import type { Feature, Geometry, GeoJsonObject } from 'geojson';

export interface CountryProperties {
  ADMIN: string;
  ISO_A3: string;
  name: string;
  capital: string;
  population: number;
  area: number;
  region: string;
  flagUrl?: string;
  funFact?: string;
}

export interface CountryFeature extends Feature<Geometry, CountryProperties> {}

// FIX: Explicitly define the CountryFeatureCollection to resolve type inference issue.
// The previous implementation extending FeatureCollection was causing an error where the `type` property was not recognized.
export interface CountryFeatureCollection extends GeoJsonObject {
  type: 'FeatureCollection';
  features: CountryFeature[];
}