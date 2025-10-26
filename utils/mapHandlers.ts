import { MarkerData } from "@/types";

export const createMarkerFromCoordinates = (
    latitude: number,
    longitude: number
): MarkerData => {
    return {
        coordinate: { latitude, longitude },
        title: 'Ubicación seleccionada',
        description: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
    };
};

export const createMarkerFromPlace = (
    lat: number,
    lng: number,
    name: string,
    address: string
): MarkerData => {
    return {
        coordinate: { latitude: lat, longitude: lng },
        title: name,
        description: address,
    };
};

export const createRegion = (
    latitude: number,
    longitude: number,
    delta: number = 0.01
) => {
    return {
        latitude,
        longitude,
        latitudeDelta: delta,
        longitudeDelta: delta,
    };
};