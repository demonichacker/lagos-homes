import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AREAS, LISTINGS } from '../../constants/listings';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [selectedArea, setSelectedArea] = useState('All');
  const [userName, setUserName] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loadName = async () => {
      try {
        const storedName = await AsyncStorage.getItem('user_name');
        if (storedName) {
          setUserName(storedName);
        }
      } catch (error) {
        console.error('Error loading name:', error);
      }
    };
    loadName();
  }, []);

  const filteredListings = selectedArea === 'All'
    ? LISTINGS
    : LISTINGS.filter(l => l.area === selectedArea);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.branding}>
          <View>
            <Text style={styles.logoText}>Lagos Homes</Text>
            {userName ? (
              <Text style={styles.welcomeText}>Welcome, {userName}</Text>
            ) : (
              <Text style={styles.welcomeText}>Find your next home</Text>
            )}
          </View>
          <TouchableOpacity
            style={styles.profileBtn}
            onPress={() => router.push('/profile')}
          >
            <Ionicons name="person-circle-outline" size={32} color="#003366" />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#999" />
          <TextInput
            placeholder="Search for homes in Lagos..."
            style={styles.searchInput}
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.areaContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.areaScroll}>
            {AREAS.map((area) => (
              <TouchableOpacity
                key={area}
                style={[
                  styles.areaItem,
                  selectedArea === area && styles.selectedAreaItem
                ]}
                onPress={() => setSelectedArea(area)}
              >
                <Text style={[
                  styles.areaText,
                  selectedArea === area && styles.selectedAreaText
                ]}>
                  {area}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.listingsContainer}>
          <Text style={styles.sectionTitle}>Featured Properties</Text>
          {filteredListings.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => router.push({
                pathname: '/details/[id]',
                params: { id: item.id }
              })}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <TouchableOpacity style={styles.heartBtn}>
                <Ionicons name="heart-outline" size={24} color="#FFFFFF" />
              </TouchableOpacity>

              <View style={styles.cardContent}>
                <View style={styles.priceRow}>
                  <Text style={styles.price}>{item.price}</Text>
                  <View style={styles.rating}>
                    <Ionicons name="star" size={16} color="#D4AF37" />
                    <Text style={styles.ratingText}>4.8</Text>
                  </View>
                </View>

                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.location}>
                  <Ionicons name="location-outline" size={14} color="#666" /> {item.location}
                </Text>

                <View style={styles.detailsRow}>
                  <View style={styles.detailItem}>
                    <Ionicons name="bed-outline" size={18} color="#003366" />
                    <Text style={styles.detailText}>{item.beds} Beds</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="water-outline" size={18} color="#003366" />
                    <Text style={styles.detailText}>{item.baths} Baths</Text>
                  </View>
                  {item.parking && (
                    <View style={styles.detailItem}>
                      <Ionicons name="car-outline" size={18} color="#003366" />
                      <Text style={styles.detailText}>Parking</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: '#FFFFFF',
    paddingTop: 10,
  },
  branding: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#003366',
  },
  welcomeText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    marginTop: -2,
  },
  profileBtn: {
    padding: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F3F5',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
  },
  filterBtn: {
    backgroundColor: '#003366',
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  areaContainer: {
    marginTop: 15,
  },
  areaScroll: {
    paddingHorizontal: 20,
    gap: 12,
  },
  areaItem: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  selectedAreaItem: {
    backgroundColor: '#003366',
    borderColor: '#003366',
  },
  areaText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  selectedAreaText: {
    color: '#FFFFFF',
  },
  listingsContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginBottom: 25,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  cardImage: {
    width: '100%',
    height: 220,
  },
  heartBtn: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 8,
  },
  cardContent: {
    padding: 15,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: '#003366',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 15,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F3F5',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  detailText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
});
