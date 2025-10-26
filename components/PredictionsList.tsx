import { Place } from '@/types';
import React from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';


interface PredictionsListProps {
    predictions: Place[];
    onSelectPlace: (placeId: string, description: string) => void;
}

export const PredictionsList: React.FC<PredictionsListProps> = ({
    predictions,
    onSelectPlace,
}) => {
    if (predictions.length === 0) return null;

    return (
        <View style={styles.container}>
            <FlatList
                data={predictions}
                keyExtractor={(item) => item.place_id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.item}
                        onPress={() => onSelectPlace(item.place_id, item.description)}
                    >
                        <Text style={styles.mainText}>
                            {item.structured_formatting.main_text}
                        </Text>
                        <Text style={styles.secondaryText}>
                            {item.structured_formatting.secondary_text}
                        </Text>
                    </TouchableOpacity>
                )}
                style={styles.list}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 75,
        left: 15,
        right: 15,
        backgroundColor: '#fff',
        borderRadius: 10,
        zIndex: 3,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        maxHeight: 300,
    },
    list: {
        borderRadius: 10,
    },
    item: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    mainText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    secondaryText: {
        fontSize: 14,
        color: '#666',
    },
});
