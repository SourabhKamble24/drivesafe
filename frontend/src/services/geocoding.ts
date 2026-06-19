const API_KEY = process.env.EXPO_PUBLIC_POSITIONSTACK_KEY;
const BASE_URL = 'http://api.positionstack.com/v1';

/**
 * Forward Geocoding: Convert an address/location name to coordinates
 */
export async function getCoordinates(address: string) {
  try {
    const response = await fetch(`${BASE_URL}/forward?access_key=${API_KEY}&query=${encodeURIComponent(address)}`);
    const data = await response.json();
    if (data && data.data && data.data.length > 0) {
      return {
        latitude: data.data[0].latitude,
        longitude: data.data[0].longitude,
        label: data.data[0].label
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching coordinates:', error);
    return null;
  }
}

/**
 * Reverse Geocoding: Convert coordinates to an address
 */
export async function getAddress(latitude: number, longitude: number) {
  try {
    const response = await fetch(`${BASE_URL}/reverse?access_key=${API_KEY}&query=${latitude},${longitude}`);
    const data = await response.json();
    if (data && data.data && data.data.length > 0) {
      return data.data[0].label; // e.g. "1600 Pennsylvania Ave NW, Washington DC"
    }
    return null;
  } catch (error) {
    console.error('Error fetching address:', error);
    return null;
  }
}
