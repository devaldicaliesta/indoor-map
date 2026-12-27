export interface RouteText {
  duration: string;
  distance: string;
  floors: string[];
  steps: string[];
}

export interface FoundLocation {
  name: string;
  place: string;
}

export interface ReaderScenario {
  venueId: string;
  venueName: string;
  originCode: string;
  originName: string;
  query: string;
  count: string;
  results: FoundLocation[];
  route: RouteText;
}

export interface DeviceScenario {
  venueId: string;
  venueName: string;
  originCode: string;
  query: string;
  route: RouteText;
  floors: string[];
}

export interface LoadScenario {
  venueId: string;
  originCode: string;
  targetLocationId: string;
  steps: number;
}

export interface Scenario {
  commit: string;
  reader: ReaderScenario;
  device: DeviceScenario;
  load: LoadScenario;
}
