export interface CityData {
  name: string;
  state: string;
  coordinates: [number, number]; // [lng, lat]
  stats: Record<string, string | number>;
  color: string;
}

export const CITIES: CityData[] = [
  {
    name: "Fresno",
    state: "CA",
    coordinates: [-119.7871, 36.7378],
    stats: {
      inventorySurge: "+110%",
      priceRange: "$300K–$450K",
      medianIncome: "$80,000",
      mortgageRate: "7%+",
    },
    color: "#E8A838",
  },
  {
    name: "Manteca",
    state: "CA",
    coordinates: [-121.2161, 37.7975],
    stats: {
      newListings: "500+",
      priceRange: "$400K–$450K",
      daysOnMarket: "90+",
      incentive: "$15K closing credits",
    },
    color: "#4ECDC4",
  },
  {
    name: "Mountain House",
    state: "CA",
    coordinates: [-121.5447, 37.7811],
    stats: {
      status: "Most extreme oversupply",
      pattern: "Every 3rd home empty",
      built: "Planned from scratch",
    },
    color: "#FF6B6B",
  },
  {
    name: "Beaumont",
    state: "CA",
    coordinates: [-116.9775, 33.9295],
    stats: {
      newListings: "2,000+ (Inland Empire)",
      priceDecline: "-1.8% YoY",
      priceRange: "$380K–$420K",
      emptyHomes: "10-12 per street",
    },
    color: "#C44D58",
  },
  {
    name: "Menifee",
    state: "CA",
    coordinates: [-117.1861, 33.6781],
    stats: {
      incorporated: "2008",
      builders: "KB, Lennar, Taylor Morrison, DR Horton",
      priceRange: "$380K–$450K",
      issue: "New homes vs new homes",
    },
    color: "#556270",
  },
  {
    name: "Lake Elsinore",
    state: "CA",
    coordinates: [-117.3270, 33.6681],
    stats: {
      buildersCutting: "46% nationally",
      offeredIncentives: "68% nationally",
      priceRange: "$400K",
      incentives: "Rate buydowns, gift cards",
    },
    color: "#7B68EE",
  },
  {
    name: "Elk Grove",
    state: "CA",
    coordinates: [-121.3716, 38.4088],
    stats: {
      priceRange: "$450K–$520K",
      trend: "5-year price low",
      buydownRate: "80-90%",
      issue: "Builder-subsidized mortgages",
    },
    color: "#2ECC71",
  },
  {
    name: "Rancho Cordova",
    state: "CA",
    coordinates: [-121.3028, 38.5891],
    stats: {
      priceRange: "$400K–$450K",
      pattern: "Models outnumber occupied",
      sign: "No trash cans on collection day",
    },
    color: "#3498DB",
  },
  {
    name: "Madera",
    state: "CA",
    coordinates: [-120.0607, 36.9613],
    stats: {
      monthlySales: "8 homes",
      salesDrop: "-80%",
      daysOnMarket: "83 days",
      priceRange: "$350K",
    },
    color: "#E67E22",
  },
  {
    name: "Lancaster",
    state: "CA",
    coordinates: [-118.1365, 34.6868],
    stats: {
      priceRange: "$280K–$350K",
      stateMedian: "$750K",
      discount: "Less than half state median",
      commuteToLA: "90 min+",
    },
    color: "#9B59B6",
  },
];

export const CALIFORNIA_CENTER: [number, number] = [-119.4179, 36.7783];
export const CALIFORNIA_BOUNDS: [[number, number], [number, number]] = [
  [-124.48, 32.53],
  [-114.13, 42.01],
];
