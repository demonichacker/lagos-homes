import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const NOTIFICATIONS = [
    {
        id: '1',
        title: 'New Listing in Lekki',
        body: 'A property matching your search was just added in Lekki Phase 1.',
        time: '2 hours ago',
        unread: true,
    },
    {
        id: '2',
        title: 'Price Drop Alert',
        body: 'The 3-bedroom apartment in Ikeja is now ₦3,500,000/yr.',
        time: '5 hours ago',
        unread: false,
    },
    {
        id: '3',
        title: 'Viewing Scheduled',
        body: 'Your viewing for the Victoria Island Terrace is confirmed for tomorrow.',
        time: '1 day ago',
        unread: false,
    },
];

export default function Notifications() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={24} color="#003366" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
                <TouchableOpacity style={styles.clearBtn}>
                    <Text style={styles.clearBtnText}>Clear All</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {NOTIFICATIONS.map((item) => (
                    <View key={item.id} style={[styles.notiItem, item.unread && styles.unreadItem]}>
                        <View style={styles.notiHeader}>
                            <Text style={styles.notiTitle}>{item.title}</Text>
                            <Text style={styles.notiTime}>{item.time}</Text>
                        </View>
                        <Text style={styles.notiBody}>{item.body}</Text>
                        {item.unread && <View style={styles.unreadDot} />}
                    </View>
                ))}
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
    clearBtn: {
        padding: 5,
    },
    clearBtnText: {
        color: '#666',
        fontSize: 14,
    },
    content: {
        padding: 20,
    },
    notiItem: {
        padding: 15,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#F1F3F5',
        position: 'relative',
    },
    unreadItem: {
        backgroundColor: '#F0F7FF',
        borderColor: '#D0E7FF',
    },
    notiHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    notiTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333',
        flex: 1,
    },
    notiTime: {
        fontSize: 12,
        color: '#999',
    },
    notiBody: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    unreadDot: {
        position: 'absolute',
        top: 15,
        right: -5,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#003366',
    },
});
