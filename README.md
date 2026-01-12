# Lagos Homes 🏠✨

A premium Real Estate application for discovering and renting homes across Lagos, Nigeria. Built with React Native and Expo, this app offers a high-end, seamless user experience tailored to the Lagos market.

## 🌟 Key Features

- **Premium Onboarding**: Engaging 3-slide introduction with beautiful gold-accented icons and deep blue branding.
- **Dynamic User Experience**: Personalized greetings and profile management using the user's name captured during authentication.
- **Smart Search & Filters**: Discover properties in specific Lagos areas (Lekki, Ikeja, Victoria Island, etc.) with intuitive filter chips.
- **Interactive Map View**: Full-screen map integration utilizing `react-native-maps` to visualize property locations across the city.
- **Detailed Listings**: High-quality image galleries, verified badges, detailed property stats, and direct agent contact options.
- **Profile Management**: Full suite of user screens including Personal Info, Favorites, My Listings, Notifications, and Settings.
- **Modern UI/UX**: Custom-designed floating tab bar, glassmorphism-inspired elements, and a sophisticated Deep Blue & Gold color palette.

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Icons**: [Expo Vector Icons](https://docs.expo.dev/guides/icons/) (Ionicons)
- **Maps**: [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- **Storage**: [@react-native-async-storage/async-storage](https://react-native-async-storage.github.io/async-storage/)
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- **Safe Area**: [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context)

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/demonichacker/lagos-homes.git
   cd lagos-homes
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npx expo start
   ```

4. **Run on iOS/Android**:
   - Press `i` for iOS simulator.
   - Press `a` for Android emulator.
   - Use the Expo Go app on your physical device to scan the QR code.

## 📁 Project Structure

```text
app/                   # Main application routes (Expo Router)
├── (tabs)/            # Main tab-based navigation
│   ├── index.tsx      # Home Screen
│   ├── explore.tsx    # Map View
│   └── _layout.tsx    # Custom Floating Tab Bar
├── details/           # Property details screens
│   └── [id].tsx       # Dynamic listing detail
├── auth.tsx           # Premium Login & Signup
├── onboarding.tsx     # Animated Onboarding
├── profile.tsx        # User Profile Modal
└── ...                # Other sub-screens (settings, favorites, etc.)
assets/                # Project assets (images, fonts, logo)
constants/             # App-wide constants and mock data
```

## 💎 Design Consistency

The app follows a strict brand guideline:
- **Primary Color**: `#003366` (Deep Blue)
- **Accent Color**: `#D4AF37` (Gold)
- **Background**: `#FFFFFF` / `#F8F9FA`
- **Typography**: Bold, clean, and professional hierarchy.

---

Developed with ❤️ for Lagos.
