import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
    Dimensions,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function AuthScreen() {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleAuth = async () => {
        try {
            if (!isLogin && name) {
                await AsyncStorage.setItem('user_name', name);
            } else if (isLogin && email) {
                const storedName = await AsyncStorage.getItem('user_name');
                if (!storedName) {
                    const derivedName = email.split('@')[0];
                    await AsyncStorage.setItem('user_name', derivedName.charAt(0).toUpperCase() + derivedName.slice(1));
                }
            }
            router.replace('/(tabs)');
        } catch (error) {
            console.error('Error saving user name:', error);
            router.replace('/(tabs)');
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <View style={styles.blueHeader}>
                <SafeAreaView style={styles.headerSafe}>
                    <View style={styles.logoContainer}>
                        <Ionicons name="home" size={80} color="#D4AF37" />
                        <Text style={styles.logoTitle}>Lagos Homes</Text>
                    </View>
                </SafeAreaView>
            </View>

            <View style={styles.formContainer}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.inner}
                >
                    <View style={styles.header}>
                        <Text style={styles.title}>{isLogin ? 'Welcome Back' : 'Create Account'}</Text>
                    </View>

                    <View style={styles.form}>
                        {!isLogin && (
                            <View style={styles.inputContainer}>
                                <Ionicons name="person-outline" size={20} color="#003366" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Full Name"
                                    placeholderTextColor="#999"
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>
                        )}
                        <View style={styles.inputContainer}>
                            <Ionicons name="mail-outline" size={20} color="#003366" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Email Address"
                                placeholderTextColor="#999"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>
                        <View style={styles.inputContainer}>
                            <Ionicons name="lock-closed-outline" size={20} color="#003366" style={styles.inputIcon} />
                            <TextInput
                                style={styles.input}
                                placeholder="Password"
                                placeholderTextColor="#999"
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                            />
                        </View>

                        {isLogin && (
                            <TouchableOpacity style={styles.forgotBtn}>
                                <Text style={styles.forgotText}>Forgot Password?</Text>
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity style={styles.button} onPress={handleAuth}>
                            <Text style={styles.buttonText}>{isLogin ? 'Login' : 'Sign Up'}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.toggle}
                            onPress={() => setIsLogin(!isLogin)}
                        >
                            <Text style={styles.toggleText}>
                                {isLogin
                                    ? "Don't have an account? Sign Up"
                                    : 'Already have an account? Login'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    blueHeader: {
        backgroundColor: '#003366',
        height: 250,
        borderBottomLeftRadius: 50,
        borderBottomRightRadius: 50,
    },
    headerSafe: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
    },
    logo: {
        width: 100,
        height: 100,
        marginBottom: 10,
        tintColor: '#FFFFFF',
    },
    logoTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#D4AF37',
        letterSpacing: 1,
    },
    formContainer: {
        flex: 1,
        marginTop: -40,
        paddingHorizontal: 30,
    },
    inner: {
        flex: 1,
    },
    header: {
        marginBottom: 30,
        paddingHorizontal: 10,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 18,
        color: '#FFFFFF',
        fontWeight: 'bold',
        opacity: 0.9,
    },
    form: {
        gap: 15,
        marginTop: 10,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#EEEEEE',
        paddingHorizontal: 15,
        height: 60,
    },
    inputIcon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    forgotBtn: {
        alignSelf: 'flex-end',
        marginTop: -5,
    },
    forgotText: {
        color: '#003366',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'right',
    },
    button: {
        backgroundColor: '#003366',
        padding: 18,
        borderRadius: 15,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#003366',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 18,
    },
    toggle: {
        marginTop: 20,
        alignItems: 'center',
    },
    toggleText: {
        color: '#003366',
        fontSize: 14,
        fontWeight: '600',
    },
});
