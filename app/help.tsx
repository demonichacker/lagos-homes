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

export default function Help() {
    const router = useRouter();

    const FAQS = [
        { q: 'How do I book a viewing?', a: 'Tap the "Request Viewing" button on any property detail page and an agent will contact you.' },
        { q: 'Are listings verified?', a: 'Yes, every listing on Lagos Homes is manually verified by our team.' },
        { q: 'What areas do you cover?', a: 'We currently cover Lekki, Ikeja, VI, Ikoyi, and Surulere.' },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={24} color="#003366" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Help & Support</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.supportCards}>
                    <TouchableOpacity style={styles.supportCard}>
                        <Ionicons name="chatbubble-ellipses-outline" size={32} color="#003366" />
                        <Text style={styles.supportCardTitle}>Chat Support</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.supportCard}>
                        <Ionicons name="call-outline" size={32} color="#003366" />
                        <Text style={styles.supportCardTitle}>Call Us</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
                {FAQS.map((faq, index) => (
                    <View key={index} style={styles.faqItem}>
                        <Text style={styles.faqQ}>{faq.q}</Text>
                        <Text style={styles.faqA}>{faq.a}</Text>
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
    content: {
        padding: 20,
    },
    supportCards: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 30,
    },
    supportCard: {
        flex: 1,
        backgroundColor: '#F8F9FA',
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EEEEEE',
    },
    supportCardTitle: {
        marginTop: 10,
        fontSize: 14,
        fontWeight: 'bold',
        color: '#003366',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
    },
    faqItem: {
        marginBottom: 25,
    },
    faqQ: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333',
        marginBottom: 8,
    },
    faqA: {
        fontSize: 14,
        color: '#666',
        lineHeight: 22,
    },
});
