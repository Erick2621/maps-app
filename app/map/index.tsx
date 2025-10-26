import { useMapSearch } from '@/hooks/useMapSearch';
import React, { useRef } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PredictionsList } from '../../components/PredictionsList';
import { SearchBar } from '../../components/SearchBar';


export const MapScreen: React.FC = () => {
    const mapRef = useRef<MapView>(null!);
    const {
        region,
        searchQuery,
        predictions,
        marker,
        loading,
        handleSearchPlaces,
        handleSelectPlace,
        handleMapPress,
    } = useMapSearch(mapRef);

    return (
        <SafeAreaView style={styles.container}>
            <SearchBar
                searchQuery={searchQuery}
                onSearchChange={handleSearchPlaces}
                loading={loading}
            />

            <PredictionsList
                predictions={predictions}
                onSelectPlace={handleSelectPlace}
            />

            <MapView
                ref={mapRef}
                provider={PROVIDER_GOOGLE}
                style={styles.map}
                region={region}
                onPress={handleMapPress}
                showsUserLocation
                showsMyLocationButton
            >
                {marker && (
                    <Marker
                        coordinate={marker.coordinate}
                        title={marker.title}
                        description={marker.description}
                    />
                )}
            </MapView>
        </SafeAreaView>
    );
};

export default MapScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    map: {
        width: '100%',
        height: '100%',
    },
})