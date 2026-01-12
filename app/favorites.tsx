import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LISTINGS } from '../constants/listings';

export default function Favorites() {
    const router = useRouter();
    const favorites = LISTINGS.slice(0, 2);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={24} color="#003366" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Favorites</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {favorites.length > 0 ? (
                    favorites.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.card}
                            onPress={() => router.push(`/details/${item.id}`)}
                        >
                            <Image source={{ uri: item.image }} style={styles.cardImage} />
                            <TouchableOpacity style={styles.heartBtn}>
                                <Ionicons name="heart" size={20} color="#FF3B30" />
                            </TouchableOpacity>
                            <View style={styles.cardContent}>
                                <Text style={styles.price}>{item.price}</Text>
                                <Text style={styles.title}>{item.title}</Text>
                                <Text style={styles.location}>{item.location}</Text>
                            </View>
                        </TouchableOpacity>
                    ))
                ) : (
                    <View style={styles.emptyContainer}>
                        <Ionicons name="heart-outline" size={80} color="#EEEEEE" />
                        <Text style={styles.emptyText}>No favorites yet</Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F3F5',
    },
    backBtn: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    content: {
        padding: 20,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        marginBottom: 15,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F1F3F5',
    },
    cardImage: {
        width: 120,
        height: 100,
    },
    heartBtn: {
        position: 'absolute',
        top: 10,
        left: 90,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 5,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 2,
    },
    cardContent: {
        flex: 1,
        padding: 12,
        justifyContent: 'center',
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#003366',
    },
    title: {
        fontSize: 14,
        color: '#333',
        marginVertical: 4,
    },
    location: {
        fontSize: 12,
        color: '#666',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
        marginTop: 10,
    },
});
