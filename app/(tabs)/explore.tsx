import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Callout, Marker } from 'react-native-maps';
import { LISTINGS } from '../../constants/listings';

const { width } = Dimensions.get('window');

// Mock coordinates for Lagos areas
const COORDINATES = {
  'Lekki Phase 1, Lagos': { latitude: 6.4483, longitude: 3.4736 },
  'Ikeja GRA, Lagos': { latitude: 6.5965, longitude: 3.3421 },
  'Victoria Island, Lagos': { latitude: 6.4281, longitude: 3.4219 },
  'Surulere, Lagos': { latitude: 6.5025, longitude: 3.3581 },
};

export default function MapScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore Lagos</Text>
      </View>

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 6.5244,
          longitude: 3.3792,
          latitudeDelta: 0.2,
          longitudeDelta: 0.2,
        }}
      >
        {LISTINGS.map((item) => {
          const coords = COORDINATES[item.location as keyof typeof COORDINATES] || COORDINATES['Lekki Phase 1, Lagos'];
          return (
            <Marker
              key={item.id}
              coordinate={coords}
              pinColor="#003366"
            >
              <Callout onPress={() => router.push({
                pathname: '/details/[id]',
                params: { id: item.id }
              })}>
                <View style={styles.callout}>
                  <Text style={styles.calloutTitle}>{item.title}</Text>
                  <Text style={styles.calloutPrice}>{item.price}</Text>
                </View>
              </Callout>
            </Marker>
          );
        })}
      </MapView>

      <View style={styles.floatingContainer}>
        <TouchableOpacity style={styles.searchFab}>
          <Ionicons name="search" size={24} color="#FFFFFF" />
          <Text style={styles.fabText}>Search Area</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003366',
  },
  map: {
    flex: 1,
  },
  callout: {
    width: 200,
    padding: 10,
  },
  calloutTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  calloutPrice: {
    fontSize: 14,
    color: '#003366',
    fontWeight: '600',
  },
  floatingContainer: {
    position: 'absolute',
    bottom: 30,
    width: width,
    alignItems: 'center',
  },
  searchFab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#003366',
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  fabText: {
    color: '#FFFFFF',
    marginLeft: 10,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
