import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { LISTINGS } from '../../constants/listings';

const { width } = Dimensions.get('window');

export default function ListingDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const item = LISTINGS.find((l) => l.id === id);

    if (!item) {
        return (
            <View style={styles.errorContainer}>
                <Text>Listing not found</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={styles.backBtnText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const onShare = async () => {
        try {
            await Share.share({
                message: `Check out this ${item.title} in ${item.location} on Lagos Homes!`,
            });
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.imageContainer}>
                    <Image source={{ uri: item.image }} style={styles.image} />
                    <SafeAreaView style={styles.headerBtns}>
                        <TouchableOpacity style={styles.circleBtn} onPress={() => router.back()}>
                            <Ionicons name="chevron-back" size={24} color="#003366" />
                        </TouchableOpacity>
                        <View style={styles.rightBtns}>
                            <TouchableOpacity style={styles.circleBtn} onPress={onShare}>
                                <Ionicons name="share-outline" size={24} color="#003366" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.circleBtn}>
                                <Ionicons name="heart-outline" size={24} color="#003366" />
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>
                </View>

                <View style={styles.content}>
                    <View style={styles.titleRow}>
                        <Text style={styles.title}>{item.title}</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>Verified</Text>
                        </View>
                    </View>

                    <Text style={styles.location}>
                        <Ionicons name="location" size={16} color="#003366" /> {item.location}
                    </Text>

                    <View style={styles.statsRow}>
                        <View style={styles.statBox}>
                            <Ionicons name="bed-outline" size={24} color="#003366" />
                            <Text style={styles.statVal}>{item.beds}</Text>
                            <Text style={styles.statLab}>Bedrooms</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Ionicons name="water-outline" size={24} color="#003366" />
                            <Text style={styles.statVal}>{item.baths}</Text>
                            <Text style={styles.statLab}>Bathrooms</Text>
                        </View>
                        <View style={styles.statBox}>
                            <Ionicons name="square-outline" size={24} color="#003366" />
                            <Text style={styles.statVal}>1,200</Text>
                            <Text style={styles.statLab}>sqft</Text>
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text style={styles.description}>{item.description}</Text>
                    </View>

                    <View style={styles.agentSection}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80' }}
                            style={styles.agentImage}
                        />
                        <View style={styles.agentInfo}>
                            <Text style={styles.agentName}>Tunde Roberts</Text>
                            <Text style={styles.agentTitle}>Verified Agent</Text>
                        </View>
                        <View style={styles.agentBtns}>
                            <TouchableOpacity style={styles.agentIconBtn}>
                                <Ionicons name="call" size={20} color="#003366" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.agentIconBtn}>
                                <Ionicons name="chatbubble-ellipses" size={20} color="#003366" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
                <View style={{ height: 100 }} />
            </ScrollView>

            <View style={styles.footer}>
                <View>
                    <Text style={styles.footerLabel}>Price</Text>
                    <Text style={styles.footerPrice}>{item.price}</Text>
                </View>
                <TouchableOpacity style={styles.primaryBtn}>
                    <Text style={styles.primaryBtnText}>Request Viewing</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backBtnText: {
        color: '#003366',
        marginTop: 10,
        fontWeight: 'bold',
    },
    imageContainer: {
        width: width,
        height: 350,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    headerBtns: {
        position: 'absolute',
        top: 20,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    rightBtns: {
        flexDirection: 'row',
        gap: 10,
    },
    circleBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    content: {
        padding: 24,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        backgroundColor: '#FFFFFF',
        marginTop: -30,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        flex: 1,
    },
    badge: {
        backgroundColor: '#E3F2FD',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeText: {
        color: '#1976D2',
        fontSize: 12,
        fontWeight: 'bold',
    },
    location: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    statBox: {
        width: (width - 80) / 3,
        backgroundColor: '#F8F9FA',
        padding: 15,
        borderRadius: 16,
        alignItems: 'center',
    },
    statVal: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 5,
    },
    statLab: {
        fontSize: 12,
        color: '#999',
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    description: {
        fontSize: 15,
        color: '#666',
        lineHeight: 24,
    },
    agentSection: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        padding: 15,
        borderRadius: 16,
    },
    agentImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    agentInfo: {
        flex: 1,
        marginLeft: 15,
    },
    agentName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    agentTitle: {
        fontSize: 13,
        color: '#999',
    },
    agentBtns: {
        flexDirection: 'row',
        gap: 10,
    },
    agentIconBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: width,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 24,
        paddingVertical: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F1F3F5',
    },
    footerLabel: {
        fontSize: 13,
        color: '#999',
    },
    footerPrice: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#003366',
    },
    primaryBtn: {
        backgroundColor: '#003366',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 16,
    },
    primaryBtnText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
