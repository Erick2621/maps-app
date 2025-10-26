import { GOOGLE_PLACES_API_KEY, USE_MOCK_DATA } from "@/constants/config";
import { Place, PlaceDetails } from "@/types";


// Datos mock para desarrollo sin API key
const mockPlaces: Place[] = [
    {
        place_id: '1',
        description: 'Plaza de Armas de Lima, Lima, Perú',
        structured_formatting: {
            main_text: 'Plaza de Armas',
            secondary_text: 'Lima, Perú',
        },
    },
    {
        place_id: '2',
        description: 'Miraflores, Lima, Perú',
        structured_formatting: {
            main_text: 'Miraflores',
            secondary_text: 'Lima, Perú',
        },
    },
    {
        place_id: '3',
        description: 'Larcomar, Miraflores, Lima',
        structured_formatting: {
            main_text: 'Larcomar',
            secondary_text: 'Miraflores, Lima',
        },
    },
    {
        place_id: '4',
        description: 'Parque Kennedy, Miraflores',
        structured_formatting: {
            main_text: 'Parque Kennedy',
            secondary_text: 'Miraflores',
        },
    },
    {
        place_id: '5',
        description: 'San Isidro, Lima, Perú',
        structured_formatting: {
            main_text: 'San Isidro',
            secondary_text: 'Lima, Perú',
        },
    },
    {
        place_id: '6',
        description: 'Barranco, Lima, Perú',
        structured_formatting: {
            main_text: 'Barranco',
            secondary_text: 'Lima, Perú',
        },
    },
    {
        place_id: '7',
        description: 'Puente de los Suspiros, Barranco',
        structured_formatting: {
            main_text: 'Puente de los Suspiros',
            secondary_text: 'Barranco',
        },
    },
    {
        place_id: '8',
        description: 'Circuito Mágico del Agua, Lima',
        structured_formatting: {
            main_text: 'Circuito Mágico del Agua',
            secondary_text: 'Lima',
        },
    },
];

const mockPlaceDetails: Record<string, PlaceDetails> = {
    '1': {
        name: 'Plaza de Armas',
        formatted_address: 'Jr. de la Unión, Lima 15001, Perú',
        geometry: {
            location: { lat: -12.0464, lng: -77.0428 },
        },
    },
    '2': {
        name: 'Miraflores',
        formatted_address: 'Miraflores, Lima, Perú',
        geometry: {
            location: { lat: -12.1196, lng: -77.0314 },
        },
    },
    '3': {
        name: 'Larcomar',
        formatted_address: 'Malecón de la Reserva 610, Miraflores 15074',
        geometry: {
            location: { lat: -12.1342, lng: -77.0274 },
        },
    },
    '4': {
        name: 'Parque Kennedy',
        formatted_address: 'Av. Óscar R. Benavides, Miraflores 15074',
        geometry: {
            location: { lat: -12.1205, lng: -77.0288 },
        },
    },
    '5': {
        name: 'San Isidro',
        formatted_address: 'San Isidro, Lima, Perú',
        geometry: {
            location: { lat: -12.0971, lng: -77.0364 },
        },
    },
    '6': {
        name: 'Barranco',
        formatted_address: 'Barranco, Lima, Perú',
        geometry: {
            location: { lat: -12.1460, lng: -77.0206 },
        },
    },
    '7': {
        name: 'Puente de los Suspiros',
        formatted_address: 'Bajada de Baños, Barranco 15063',
        geometry: {
            location: { lat: -12.1475, lng: -77.0198 },
        },
    },
    '8': {
        name: 'Circuito Mágico del Agua',
        formatted_address: 'Jr. Madre de Dios, Lima 15046',
        geometry: {
            location: { lat: -12.0730, lng: -77.0523 },
        },
    },
};

export const searchPlaces = async (text: string): Promise<Place[]> => {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 300));

    if (USE_MOCK_DATA) {
        // Filtrar lugares mock basado en el texto
        const filtered = mockPlaces.filter(place =>
            place.description.toLowerCase().includes(text.toLowerCase())
        );
        return filtered;
    }

    try {
        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
                text
            )}&key=${GOOGLE_PLACES_API_KEY}&language=es&components=country:pe`
        );
        const data = await response.json();

        return data.predictions || [];
    } catch (error) {
        console.error('Error buscando lugares:', error);
        return [];
    }
};

export const getPlaceDetails = async (placeId: string): Promise<PlaceDetails | null> => {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 300));

    if (USE_MOCK_DATA) {
        return mockPlaceDetails[placeId] || null;
    }

    try {
        const response = await fetch(
            `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_PLACES_API_KEY}&language=es`
        );
        const data = await response.json();

        return data.result || null;
    } catch (error) {
        console.error('Error obteniendo detalles:', error);
        return null;
    }
};