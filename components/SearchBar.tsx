import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    TextInput,
    View,
} from 'react-native';

interface SearchBarProps {
    searchQuery: string;
    onSearchChange: (text: string) => void;
    loading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
    searchQuery,
    onSearchChange,
    loading,
}) => {
    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Buscar ubicación..."
                value={searchQuery}
                onChangeText={onSearchChange}
                placeholderTextColor="#999"
            />
            {loading && (
                <ActivityIndicator
                    style={styles.loadingIndicator}
                    size="small"
                    color="#4285F4"
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        zIndex: 2,
    },
    input: {
        flex: 1,
        height: 45,
        backgroundColor: '#f5f5f5',
        borderRadius: 10,
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#333',
    },
    loadingIndicator: {
        marginLeft: 10,
    },
});