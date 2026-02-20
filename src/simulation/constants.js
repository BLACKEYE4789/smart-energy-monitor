export const initialAppliances = [
  { id: 1, name: 'Ceiling Fan', power: 75, isOn: true, category: 'Comfort', room: 'Living Room', health: 92, icon: '🌀' },
  { id: 2, name: 'Light (LED)', power: 20, isOn: true, category: 'Lighting', room: 'Living Room', health: 98, icon: '💡' },
  { id: 3, name: 'AC (1.5 Ton)', power: 1500, isOn: false, category: 'HVAC', room: 'Bedroom', health: 85, icon: '❄️' },
  { id: 4, name: 'Smart TV', power: 120, isOn: false, category: 'Entertainment', room: 'Living Room', health: 95, icon: '📺' },
  { id: 5, name: 'Refrigerator', power: 300, isOn: true, category: 'Kitchen', room: 'Kitchen', health: 78, icon: '🧊' },
  { id: 6, name: 'Washing Machine', power: 500, isOn: false, category: 'Appliances', room: 'Utility', health: 88, icon: '🫧' },
  { id: 7, name: 'Bedroom Light', power: 15, isOn: false, category: 'Lighting', room: 'Bedroom', health: 100, icon: '💡' },
  { id: 8, name: 'Water Heater', power: 2000, isOn: false, category: 'Kitchen', room: 'Bathroom', health: 72, icon: '🚿' },
];

export const SIMULATION_SPEED = 60; // 1 real second = 60 simulation seconds (1 minute)
export const ELECTRICITY_RATE = 7.0; // ₹ per kWh (Standard)
export const CARBON_INTENSITY = 0.82; // kg CO2 per kWh

// Time Of Use Tariffs
export const TARIFFS = {
  peak: { rate: 12.0, label: 'Peak', hours: [18, 19, 20, 21], color: 'text-red-400' },
  offPeak: { rate: 4.5, label: 'Off-Peak', hours: [23, 0, 1, 2, 3, 4, 5], color: 'text-emerald-400' },
  standard: { rate: 7.0, label: 'Standard', hours: [], color: 'text-sky-400' }, // fallback
};

export function getTariffForHour(hour) {
  if (TARIFFS.peak.hours.includes(hour)) return TARIFFS.peak;
  if (TARIFFS.offPeak.hours.includes(hour)) return TARIFFS.offPeak;
  return TARIFFS.standard;
}

// Weather types and their solar multipliers
export const WEATHER_TYPES = {
  Sunny: { label: 'Sunny', solarMultiplier: 1.0, icon: '☀️', description: 'Clear skies, maximum solar' },
  Cloudy: { label: 'Cloudy', solarMultiplier: 0.45, icon: '⛅', description: 'Reduced solar output' },
  Rainy: { label: 'Rainy', solarMultiplier: 0.08, icon: '🌧️', description: 'Very low solar output' },
  Stormy: { label: 'Stormy', solarMultiplier: 0.02, icon: '⛈️', description: 'Near zero solar output' },
};
