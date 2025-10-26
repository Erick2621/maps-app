import { useState } from 'react';
import { Keyboard } from 'react-native';
import MapView from 'react-native-maps';

import { INITIAL_REGION } from '@/constants/config';
import { getPlaceDetails, searchPlaces as searchPlacesService } from '@/services/placesService';
import { Location, MarkerData, Place } from '../types';
import { createMarkerFromCoordinates, createMarkerFromPlace, createRegion } from '../utils/mapHandlers';

export const useMapSearch = (mapRef: React.RefObject<MapView>) => {
    const [region, setRegion] = useState<Location>(INITIAL_REGION);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [predictions, setPredictions] = useState<Place[]>([]);
    const [marker, setMarker] = useState<MarkerData | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const handleSearchPlaces = async (text: string) => {
        setSearchQuery(text);

        if (text.length > 2) {
            setLoading(true);
            const results = await searchPlacesService(text);
            setPredictions(results);
            setLoading(false);
        } else {
            setPredictions([]);
        }
    };

    const handleSelectPlace = async (placeId: string, description: string) => {
        setLoading(true);
        Keyboard.dismiss();

        const placeDetails = await getPlaceDetails(placeId);

        if (placeDetails && placeDetails.geometry) {
            const { lat, lng } = placeDetails.geometry.location;
            const newRegion = createRegion(lat, lng);
            const newMarker = createMarkerFromPlace(
                lat,
                lng,
                placeDetails.name || description,
                placeDetails.formatted_address || ''
            );

            setRegion(newRegion);
            setMarker(newMarker);
            mapRef.current?.animateToRegion(newRegion, 1000);
        }

        setLoading(false);
        setPredictions([]);
        setSearchQuery('');
    };

    const handleMapPress = (e: any) => {
        const { latitude, longitude } = e.nativeEvent.coordinate;
        const newMarker = createMarkerFromCoordinates(latitude, longitude);
        setMarker(newMarker);
    };

    return {
        region,
        searchQuery,
        predictions,
        marker,
        loading,
        handleSearchPlaces,
        handleSelectPlace,
        handleMapPress,
    };
};