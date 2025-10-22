/*CODE ATTRIBUTION*/
/*TITLE: IIE MAST5112 Module Manual 2025*/
/*AUTHOR: The Independent Institute of Education (Pty) Ltd*/
/*DATE: 07/03/2025*/
/*VERSION: 1.0*/
/*AVAILABLE: https://advtechonline.sharepoint.com/:w:/r/sites/TertiaryStudents/_layouts/15/Doc.aspx?sourcedoc=%7BC4AAF478-96AC-4469-8005-F7CDC4A15EBB%7D&file=MAST5112MM.docx&action=default&mobileredirect=true*/

/*CODE ATTRIBUTION*/
/*TITLE: KeyboardAvoidingView – React Native Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/keyboardavoidingview */

/*CODE ATTRIBUTION*/
/*TITLE: React Navigation – NavigationContainer*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 15/10/2025*/
/*VERSION: 6.1*/
/*AVAILABLE: https://reactnavigation.org/docs/navigation-container */

/*CODE ATTRIBUTION*/
/*TITLE: React Navigation – Bottom Tab Navigator*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 15/10/2025*/
/*VERSION: 6.1*/
/*AVAILABLE: https://reactnavigation.org/docs/bottom-tab-navigator */

/*CODE ATTRIBUTION*/
/*TITLE: React Native Picker Documentation*/
/*AUTHOR: React Native Community*/
/*DATE: 15/10/2025*/
/*VERSION: 2.6.1*/
/*AVAILABLE: https://github.com/react-native-picker/picker */

/*CODE ATTRIBUTION*/
/*TITLE: W3Schools – React Native Tutorial*/
/*AUTHOR: Refsnes Data*/
/*DATE: 15/10/2025*/
/*VERSION: 1.0*/
/*AVAILABLE: https://www.w3schools.com/react/react_native_intro.asp */

/*CODE ATTRIBUTION*/
/*TITLE: Expo ImageBackground Reference*/
/*AUTHOR: Expo Documentation*/
/*DATE: 15/10/2025*/
/*VERSION: 50.0*/
/*AVAILABLE: https://docs.expo.dev/versions/latest/react-native/imagebackground/ */

/*CODE ATTRIBUTION*/
/*TITLE: Dimensions API – React Native Docs*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/dimensions */

// Importing the core React library along with React Hooks
// useState: allows state management inside functional components
// useMemo: optimizes performance by memoizing computed values (used later in filtering)
import React, { useMemo, useState } from 'react';

// Importing essential UI components from the React Native library
// Each import represents a built-in component for structuring layouts and interactivity
import {
  StyleSheet,           // Enables defining custom CSS-like styles for all components
  Text,                 // Renders text elements on the screen
  View,                 // A flexible container for layout composition (similar to a div)
  FlatList,             // Efficiently renders large lists of items using lazy loading
  TextInput,            // Allows user text input (used for forms)
  TouchableOpacity,     // Provides a pressable element with fade animation for buttons
  SafeAreaView,         // Ensures content renders within safe boundaries (avoiding notches)
  Image,                // Displays images from local files or URLs
  Alert,                // Displays native alert popups to the user (used for validation)
  ScrollView,           // Allows vertical or horizontal scrolling for grouped content
  KeyboardAvoidingView, // Automatically adjusts layout when the keyboard appears
  Platform,             // Detects the operating system (iOS or Android) for conditional behavior
  ImageBackground,      // Displays an image as a background with child components layered on top
  Dimensions,           // Provides screen width/height for responsive design calculations
} from 'react-native';

// Importing the navigation container from React Navigation
// It serves as the main wrapper that enables screen transitions and state handling
import { NavigationContainer } from '@react-navigation/native';

// Importing a bottom tab navigator to create tab-based navigation (e.g., Home / Add Menu)
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Importing the Picker component used for dropdown menus (select course type)
// Provides platform-specific native picker UI on both iOS and Android
import { Picker } from '@react-native-picker/picker';

// Importing TypeScript type definitions used for enforcing data consistency
// MenuItem defines the structure of each dish item (name, price, image, etc.)
// Course is a string union type representing categories like 'Starters', 'Mains', or 'Desserts'
import { MenuItem, Course } from './type';



const TOKENS = {
  color: {
    bg: '#0b0b0c',           // near black background for fine dining ambiance
    card: '#121317',         // deep charcoal card
    cardAlt: '#16171c',      // subtle elevation contrast
    text: '#f3f4f6',         // soft white text
    textMuted: '#c9cad1',    // muted secondary text
    gold: '#d4af37',         // elegant gold accent
    goldSoft: '#f5e6b3',     // gentle gold for subtle elements
    divider: '#1f2030',      // hairline separators
    success: '#20c997',      // supportive status color
    danger: '#ef4444',       // supportive status color
  },
  // Defines corner radius values for consistent rounded edges across UI components
  // These are used for buttons, cards, and containers to create a cohesive, soft visual style
  radius: {
    sm: 10,  // Small radius — subtle rounding (used for buttons and small boxes)
    md: 14,  // Medium radius — moderate curvature for mid-sized components
    lg: 18,  // Large radius — noticeable rounding, often used for cards or modals
    xl: 22,  // Extra large radius — strongest curvature, typically for major elements like overlays
  },

  // Defines consistent spacing (padding and margin) values used throughout the app
  // Improves readability and creates balanced visual rhythm for vertical and horizontal alignment
  space: {
    xs: 6,   // Extra small spacing — tight element grouping (e.g., label + input)
    sm: 10,  // Small spacing — general minor padding
    md: 14,  // Medium spacing — default for most layout paddings/margins
    lg: 20,  // Large spacing — for separating major sections
    xl: 28,  // Extra large — generous white space for hero sections or cards
    xxl: 36, // Extra-extra large — used sparingly for top-level padding or headers
  },

  // Defines reusable shadow presets for elevation effects
  // This adds depth to UI elements, following Material Design principles for hierarchy
  shadow: {
    card: {
      shadowColor: '#000',                   // Black shadow for subtle contrast
      shadowOpacity: 0.25,                   // 25% opacity keeps shadows soft and natural
      shadowRadius: 12,                      // How blurred the shadow edges appear
      shadowOffset: { width: 0, height: 10 }, // Pushes shadow slightly downward
      elevation: 8,                          // Android-specific elevation equivalent for shadows
    },
  },
};


/*CODE ATTRIBUTION*/
/*TITLE: React Native – StyleSheet and Styling Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/stylesheet */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Colors and Theming Guide*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/colors */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript Handbook – Object and Constant Typing*/
/*AUTHOR: Microsoft Corporation*/
/*DATE: 15/10/2025*/
/*VERSION: 5.3*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/2/objects.html */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Shadows, Elevation, and Layout Design*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/shadow-props */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Design Systems and Theming with Constants*/
/*AUTHOR: Expo Documentation Team*/
/*DATE: 15/10/2025*/
/*VERSION: 50.0*/
/*AVAILABLE: https://docs.expo.dev/guides/using-themes/ */


// Screen sizing for responsive media
const { width } = Dimensions.get('window');

// Title: Bottom tab navigator setup
// Rationale: Simple two tab layout, Home and Add Menu, uses emoji icons to avoid additional libraries
const Tab = createBottomTabNavigator();

/**
 * Title: Predefined menu items
 * Provenance: Values copied from Menu Types.docx, including dish names, descriptions, prices, and image URLs
 * Integrity note: Names, descriptions, prices, and links are kept faithful to the source document :contentReference[oaicite:2]{index=2}.
 */
const predefinedItems: MenuItem[] = [
  // Starters
  {
    id: 'starter-1',
    dishName: 'BRUSCHETTA',
    description: 'With tomatos and onions',
    course: 'Starters',
    price: 300,
    image: 'https://images.unsplash.com/photo-1667207888295-94752c1ee4e7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774',
  },
  {
    id: 'starter-2',
    dishName: 'FRIED MUSHROOMS',
    description: 'With fried potatoes, vegetables, and olive oil',
    course: 'Starters',
    price: 350,
    image: 'https://images.unsplash.com/photo-1651326752381-c5bcaacb2ba0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1740',
  },
  {
    id: 'starter-3',
    dishName: 'MAGHERITTA PIZZA',
    description: 'Tamaot sauce and cheese',
    course: 'Starters',
    price: 400,
    image: 'https://images.unsplash.com/photo-1747654168933-a0a0c9d78d68?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774',
  },
  {
    id: 'starter-4',
    dishName: 'SPAGHETTI',
    description: 'Chicken, tamato, and parsley',
    course: 'Starters',
    price: 380,
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774',
  },

  // Mains
  {
    id: 'main-1',
    dishName: 'GRILLED T-BONE STEAK',
    description: 'Juicy steak, mushrooms, vegetables, potatoes, and french dressing',
    course: 'Mains',
    price: 550,
    image: 'https://images.unsplash.com/photo-1558030137-a2a62ab5cd56?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1631',
  },
  {
    id: 'main-2',
    dishName: 'GRILLED LAMB CHOPS',
    description: 'Tender lamb, roast potatoes, carrots, asparagus',
    course: 'Mains',
    price: 600,
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=774',
  },
  {
    id: 'main-3',
    dishName: 'GRILLED PORK CHOPS',
    description: 'Succulent pork, roast potatoes, artichokes, sweetcorn',
    course: 'Mains',
    price: 580,
    image: 'https://images.unsplash.com/photo-1661424793602-22446e0d7d93?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1740',
  },
  {
    id: 'main-4',
    dishName: 'BEEF BURGER',
    description: 'Two patties, lettuce, tomato, cheese, onions, and french fries',
    course: 'Mains',
    price: 450,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1602',
  },

  // Desserts
  {
    id: 'dessert-1',
    dishName: 'APPLE PIE',
    description: 'With ice cream',
    course: 'Desserts',
    price: 200,
    image: 'https://images.unsplash.com/photo-1535920527002-b35e96722eb9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1887',
  },
  {
    id: 'dessert-2',
    dishName: 'ASSORTED DONUTS',
    description: 'Six fresh donuts with various flavours',
    course: 'Desserts',
    price: 150,
    image: 'https://images.unsplash.com/photo-1711803575069-a6bb5fb029ab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1740',
  },
  {
    id: 'dessert-3',
    dishName: 'WAFFLE WITH ICE CREAM',
    description: 'Warm waffles topped with vanilla ice cream, syrup, and fresh strawberries',
    course: 'Desserts',
    price: 220,
    image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1887',
  },
  {
    id: 'dessert-4',
    dishName: 'CHOCOLATE LAVA CAKE',
    description: 'Warm molten chocolate cake served with vanilla ice cream and berry compote',
    course: 'Desserts',
    price: 250,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1740',
  },
];

/*CODE ATTRIBUTION*/
/*TITLE: React – useState Hook Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 18.2*/
/*AVAILABLE: https://react.dev/reference/react/useState */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Navigation Best Practices*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 15/10/2025*/
/*VERSION: 6.1*/
/*AVAILABLE: https://reactnavigation.org/docs/state-persistence */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Image Background Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/imagebackground */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript with React – Component Props and State Typing*/
/*AUTHOR: Microsoft Corporation*/
/*DATE: 15/10/2025*/
/*VERSION: 5.3*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/react.html */

/**
 * Main App Component
 *
 * This serves as the entry point and root structure of the entire application.
 * It manages global state (menuItems) using React's useState hook and renders the
 * welcome screen initially before navigating to the main tabbed interface.
 *
 * State:
 * - currentScreen: controls whether the user sees the welcome screen or main menu
 * - menuItems: stores the array of all menu items (predefined + user-added)
 *
 * Children:
 * - WelcomeScreen: displays a branded splash screen with a start button
 * - MainApp: renders the tabbed interface with Home and Add Menu screens
 */
const App = () => {
  // Track whether user is on welcome screen ('welcome') or main interface ('main').
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'main'>('welcome');

  // Stores the full collection of all menu items, initialized with predefined items.
  // When users add new items, setMenuItems is called to merge them into this array.
  const [menuItems, setMenuItems] = useState<MenuItem[]>(predefinedItems);

  // Conditional rendering: show welcome screen first, then main app after user clicks "Start".
  return currentScreen === 'welcome' ? (
    <WelcomeScreen onStart={() => setCurrentScreen('main')} />
  ) : (
    <MainApp menuItems={menuItems} setMenuItems={setMenuItems} />
  );
};

/*CODE ATTRIBUTION*/
/*TITLE: React Native – TouchableOpacity and Pressable Components*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/touchableopacity */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – ImageBackground API*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/imagebackground */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Flexbox Layout Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/flexbox */

/**
 * WelcomeScreen Component
 *
 * Displays a branded splash screen when the app is first opened.
 * Features an elegant background image, the app title, and a button to proceed.
 *
 * Props:
 * - onStart: callback function triggered when user taps "Start" button, used to navigate to main app.
 */
const WelcomeScreen = ({ onStart }: { onStart: () => void }) => {
  return (
    // ImageBackground wraps the entire screen, displaying a food-themed hero image.
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1740',
      }}
      style={styles.welcomeBackground}
      resizeMode="cover" // Ensures the image fills the screen proportionally
    >
      {/* Semi-transparent overlay to improve text readability */}
      <View style={styles.overlay} />

      {/* Main content container positioned at the center */}
      <View style={styles.welcomeContent}>
        {/* App title with large, elegant typography */}
        <Text style={styles.welcomeTitle}>CHRISTOFFEL'S{'\n'}FINE DINING</Text>

        {/* Subtitle or tagline providing context */}
        <Text style={styles.welcomeSubtitle}>
          Curated Menu Excellence
        </Text>

        {/* Call-to-action button that navigates to the main app */}
        <TouchableOpacity style={styles.welcomeBtn} onPress={onStart}>
          <Text style={styles.welcomeBtnText}>Enter</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};

/*CODE ATTRIBUTION*/
/*TITLE: React Navigation – Tab Navigator Setup*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 15/10/2025*/
/*VERSION: 6.1*/
/*AVAILABLE: https://reactnavigation.org/docs/tab-based-navigation */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – NavigationContainer and Screen Props*/
/*AUTHOR: React Navigation Contributors*/
/*DATE: 15/10/2025*/
/*VERSION: 6.1*/
/*AVAILABLE: https://reactnavigation.org/docs/navigation-container */

/**
 * MainApp Component
 *
 * This component provides the main interface after the welcome screen.
 * It sets up a tab-based navigation structure using React Navigation's bottom tabs.
 * The two tabs are:
 * - Home: displays the full menu list with filtering options
 * - Add Menu: provides a form to add new custom dishes
 *
 * Props:
 * - menuItems: array of all menu items (to display in Home and filter)
 * - setMenuItems: state updater to add new items when form is submitted
 */
const MainApp = ({
  menuItems,
  setMenuItems,
}: {
  menuItems: MenuItem[];
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}) => {
  return (
    // NavigationContainer wraps the entire navigation structure and provides navigation state management
    <NavigationContainer>
      {/* Tab.Navigator creates the bottom tab navigation UI */}
      <Tab.Navigator
        screenOptions={{
          // Hides default header since custom headers are rendered within each screen
          headerShown: false,
          // Customizes the appearance of the tab bar (background, border, active/inactive text colors)
          tabBarStyle: {
            backgroundColor: TOKENS.color.card,
            borderTopWidth: 1,
            borderTopColor: TOKENS.color.divider,
            height: 70,
            paddingBottom: 10,
          },
          tabBarActiveTintColor: TOKENS.color.gold,    // Active tab text color
          tabBarInactiveTintColor: TOKENS.color.textMuted, // Inactive tab text color
        }}
      >
        {/* Home tab — displays menu list and filtering */}
        <Tab.Screen
          name="Home"
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 24 }}>🏠</Text>, // Emoji icon for Home
          }}
        >
          {/* Passing menuItems as props into HomeScreen */}
          {() => <HomeScreen menuItems={menuItems} />}
        </Tab.Screen>

        {/* Add Menu tab — form to add new dishes */}
        <Tab.Screen
          name="Add Menu"
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 24 }}>➕</Text>, // Emoji icon for Add
          }}
        >
          {/* Passing both menuItems and setMenuItems so form can update state */}
          {() => (
            <AddMenuScreen
              menuItems={menuItems}
              setMenuItems={setMenuItems}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
};

/*CODE ATTRIBUTION*/
/*TITLE: React – useMemo Hook for Performance Optimization*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 18.2*/
/*AVAILABLE: https://react.dev/reference/react/useMemo */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – FlatList Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/flatlist */

/*CODE ATTRIBUTION*/
/*TITLE: Array Methods – Filter, Map, and Functional Iteration in JavaScript*/
/*AUTHOR: Mozilla Developer Network*/
/*DATE: 15/10/2025*/
/*VERSION: ES2024*/
/*AVAILABLE: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array */

/**
 * HomeScreen Component
 *
 * Displays the complete menu in card format with category filtering.
 * Users can browse dishes by selecting a course from a dropdown (Starters, Mains, Desserts, or All).
 * The list is rendered efficiently using FlatList, which optimizes memory usage.
 *
 * Props:
 * - menuItems: array of all available dishes (from parent state)
 *
 * Local State:
 * - selectedCourse: the currently selected course filter ('All', 'Starters', 'Mains', or 'Desserts')
 */
const HomeScreen = ({ menuItems }: { menuItems: MenuItem[] }) => {
  // State to track which course is currently selected in the filter dropdown.
  const [selectedCourse, setSelectedCourse] = useState<Course | 'All'>('All');

  // useMemo ensures that the filtered list is only recomputed when menuItems or selectedCourse changes.
  // This improves performance and prevents unnecessary re-renders.
  const filteredItems = useMemo(() => {
    if (selectedCourse === 'All') {
      return menuItems; // Show all items if no specific filter is applied
    }
    return menuItems.filter(item => item.course === selectedCourse); // Filter by selected course
  }, [menuItems, selectedCourse]); // Dependencies: recompute when either value changes

  // Calculate average price for the currently filtered items (displayed in header)
  const avgPrice =
    filteredItems.length > 0
      ? (
          filteredItems.reduce((sum, item) => sum + item.price, 0) /
          filteredItems.length
        ).toFixed(2)
      : '0.00';

  return (
    <SafeAreaView style={styles.container}>
      {/* Header section: title, subtitle, and filter dropdown */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Our Menu</Text>
        <Text style={styles.headerSubtitle}>
          {/* Dynamically updates based on filter and displays average price */}
          {filteredItems.length} Dish{filteredItems.length !== 1 && 'es'} • Avg
          R{avgPrice}
        </Text>

        {/* Dropdown for filtering menu items by course */}
        <View style={styles.pickerShell}>
          <Picker
            selectedValue={selectedCourse}
            onValueChange={value => setSelectedCourse(value as Course | 'All')}
            style={styles.picker}
          >
            <Picker.Item label="All Courses" value="All" />
            <Picker.Item label="Starters" value="Starters" />
            <Picker.Item label="Mains" value="Mains" />
            <Picker.Item label="Desserts" value="Desserts" />
          </Picker>
        </View>
      </View>

      {/* FlatList efficiently renders the list of filtered menu items.
          keyExtractor ensures each item has a unique identifier.
          renderItem defines how each individual card is displayed. */}
      <FlatList
        data={filteredItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.menuCard}>
            {/* Display menu item image if available, otherwise show placeholder */}
            {item.image ? (
              <Image
                source={{ uri: item.image }}
                style={styles.menuImage}
                resizeMode="cover" // Ensures image fills space without distortion
              />
            ) : (
              // Fallback placeholder if no image URL is provided
              <View style={[styles.menuImage, styles.menuImagePlaceholder]}>
                <Text style={styles.menuImagePlaceholderText}>No Image</Text>
              </View>
            )}

            {/* Card body: dish name, price, description, and course badge */}
            <View style={styles.menuBody}>
              {/* Header row: dish name on left, price on right */}
              <View style={styles.menuHeaderRow}>
                <Text style={styles.menuTitle}>{item.dishName}</Text>
                <Text style={styles.menuPrice}>R{item.price}</Text>
              </View>

              {/* Description text providing details about the dish */}
              <Text style={styles.menuDesc}>{item.description}</Text>

              {/* Footer row: course badge and "View details" link */}
              <View style={styles.menuFooterRow}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.course}</Text>
                </View>
                <Text style={styles.seeMore}>View details →</Text>
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={styles.list} // Adds padding and spacing around list
      />
    </SafeAreaView>
  );
};

/*CODE ATTRIBUTION*/
/*TITLE: React Native – TextInput and Form Handling*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/textinput */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Alert API for Validation Messages*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/alert */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript with React – Typing Form State and Event Handlers*/
/*AUTHOR: Microsoft Corporation*/
/*DATE: 15/10/2025*/
/*VERSION: 5.3*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/react.html */

// AddMenuScreen component allows users to manually add new menu items to the app.
// It provides form fields for dish name, description, course category, price, and optional image URL.
// Props: menuItems (existing list) and setMenuItems (state updater function from parent).
const AddMenuScreen = ({
  menuItems,
  setMenuItems,
}: {
  menuItems: MenuItem[];
  setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
}) => {
  // Local state for each form field
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<Course>('Starters');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  /**
   * handleAddItem function
   *
   * Validates all required fields and adds a new menu item to the global state.
   * If validation passes, it creates a new MenuItem object, appends it to menuItems,
   * clears the form, and displays a success message.
   */
  const handleAddItem = () => {
    // Validation: ensure name, description, and price are filled in
    if (!dishName.trim() || !description.trim() || !price.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    // Parse price as a float and validate it's a positive number
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      Alert.alert('Error', 'Please enter a valid price');
      return;
    }

    // Create a new MenuItem object with a unique ID and user-entered values
    const newItem: MenuItem = {
      id: `custom-${Date.now()}`, // Unique identifier generated from current timestamp
      dishName: dishName.trim(),  // Remove leading/trailing whitespace
      description: description.trim(),
      course,
      price: parsedPrice,
      image: image.trim() || undefined, // If no image provided, set to undefined
    };

    // Add the new item to the menuItems array using the parent's state updater
    setMenuItems([...menuItems, newItem]);

    // Clear all form fields after successful submission
    setDishName('');
    setDescription('');
    setCourse('Starters');
    setPrice('');
    setImage('');

    // Show success confirmation to the user
    Alert.alert('Success', 'Menu item added successfully!');
  };

  /**
   * clearForm function
   *
   * Resets all form fields to their initial state, allowing users to start over.
   */
  const clearForm = () => {
    setDishName('');
    setDescription('');
    setCourse('Starters');
    setPrice('');
    setImage('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with title and subtitle */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add New Dish</Text>
        <Text style={styles.headerSubtitle}>
          Expand your menu with a custom entry
        </Text>
      </View>

      {/* KeyboardAvoidingView adjusts screen layout dynamically when the keyboard appears.
        This prevents input fields from being hidden behind the keyboard.
        The behavior prop ensures iOS uses 'padding' while Android layout remains default. */}
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: 'padding', android: undefined })}
        style={{ flex: 1 }}
      >

        {/* ScrollView enables vertical scrolling in case the form height exceeds screen space.
          This ensures full accessibility on small screens or when the keyboard is open. */}
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.formCard}>
            {/* Form title and subtitle (for clarity) */}
            <Text style={styles.formTitle}>Menu Details</Text>
            <Text style={styles.formSubtitle}>
              All fields marked with * are required
            </Text>

            {/* Dish Name Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Dish Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Grilled Salmon"
                placeholderTextColor="#6b6c7d"
                value={dishName}
                onChangeText={setDishName}
              />
            </View>

            {/* Description Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Description *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe ingredients, preparation, or flavors"
                placeholderTextColor="#6b6c7d"
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4}
              />
            </View>

            {/* Course Picker */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Course *</Text>
              <View style={styles.pickerShell}>
                <Picker
                  selectedValue={course}
                  onValueChange={value => setCourse(value as Course)}
                  style={styles.picker}
                >
                  <Picker.Item label="Starters" value="Starters" />
                  <Picker.Item label="Mains" value="Mains" />
                  <Picker.Item label="Desserts" value="Desserts" />
                </Picker>
              </View>
            </View>

            {/* Price Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Price (R) *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., 450"
                placeholderTextColor="#6b6c7d"
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
              />
            </View>

            {/* Image URL Input (Optional) */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Image URL (Optional)</Text>
              <TextInput
                style={styles.input}
                placeholder="https://example.com/dish.jpg"
                placeholderTextColor="#6b6c7d"
                value={image}
                onChangeText={setImage}
                autoCapitalize="none"
              />
              <Text style={styles.helperNote}>
                Leave blank if no image is available
              </Text>

              {/* Image preview: displays the image if a valid URL is provided */}
              {image ? (
                <Image
                  source={{ uri: image }}
                  style={styles.preview}
                  resizeMode="cover"
                />
              ) : null}
            </View>

            {/* Submit Button */}
            <TouchableOpacity style={styles.primaryBtn} onPress={handleAddItem}>
              <Text style={styles.primaryBtnText}>Add to Menu</Text>
            </TouchableOpacity>

            {/* Clear Form Button */}
            <TouchableOpacity style={styles.ghostBtn} onPress={clearForm}>
              <Text style={styles.ghostBtnText}>Clear Form</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

/*CODE ATTRIBUTION*/
/*TITLE: React Native – StyleSheet and Styling Documentation*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/stylesheet */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Colors and Theming Guide*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/colors */

/*CODE ATTRIBUTION*/
/*TITLE: TypeScript Handbook – Object and Constant Typing*/
/*AUTHOR: Microsoft Corporation*/
/*DATE: 15/10/2025*/
/*VERSION: 5.3*/
/*AVAILABLE: https://www.typescriptlang.org/docs/handbook/2/objects.html */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Shadows, Elevation, and Layout Design*/
/*AUTHOR: Meta Platforms, Inc.*/
/*DATE: 15/10/2025*/
/*VERSION: 0.76*/
/*AVAILABLE: https://reactnative.dev/docs/shadow-props */

/*CODE ATTRIBUTION*/
/*TITLE: React Native – Design Systems and Theming with Constants*/
/*AUTHOR: Expo Documentation Team*/
/*DATE: 15/10/2025*/
/*VERSION: 50.0*/
/*AVAILABLE: https://docs.expo.dev/guides/using-themes/ */

// StyleSheet.create() defines all styles for the entire app.
// Organized by sections: global layout, welcome screen, header, menu cards, forms, buttons, etc.
const styles = StyleSheet.create({
  // ==============================
  // GLOBAL LAYOUT
  // ==============================

  // Main container (SafeAreaView) applied to all screens.
  container: {
    flex: 1,
    backgroundColor: TOKENS.color.bg,
  },

  // ==============================
  // WELCOME SCREEN
  // ==============================

  // Full-screen background image wrapper for the welcome screen.
  welcomeBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Semi-transparent black overlay to darken the background image for better text contrast.
  overlay: {
    ...StyleSheet.absoluteFillObject,          // Fills entire screen
    backgroundColor: 'rgba(0, 0, 0, 0.6)',     // 60% opacity black
  },

  // Content container positioned centrally on welcome screen.
  welcomeContent: {
    alignItems: 'center',
    paddingHorizontal: TOKENS.space.xl,
    zIndex: 1,                                 // Ensures content appears above overlay
  },

  // Main title text on welcome screen (large, bold, elegant).
  welcomeTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: TOKENS.color.text,
    textAlign: 'center',
    marginBottom: TOKENS.space.md,
    letterSpacing: 1.5,                        // Adds spacing between letters for refined look
  },

  // Subtitle/tagline on welcome screen.
  welcomeSubtitle: {
    fontSize: 16,
    color: TOKENS.color.goldSoft,
    textAlign: 'center',
    marginBottom: TOKENS.space.xxl,
    fontWeight: '500',
  },

  // "Enter" button on welcome screen.
  welcomeBtn: {
    backgroundColor: TOKENS.color.gold,
    paddingHorizontal: TOKENS.space.xxl,
    paddingVertical: TOKENS.space.md,
    borderRadius: TOKENS.radius.xl,
    ...TOKENS.shadow.card,                     // Adds subtle shadow for depth
  },

  // Text for the "Enter" button.
  welcomeBtnText: {
    color: '#0b0b0c',                          // Dark text on gold background
    fontWeight: '900',
    fontSize: 18,
    letterSpacing: 1,
  },

  // ==============================
  // HEADER SECTION
  // ==============================

  // Header container used in both Home and Add Menu screens.
  header: {
    padding: TOKENS.space.lg,
    borderBottomWidth: 1,
    borderBottomColor: TOKENS.color.divider,
  },

  // Main header title (large and bold).
  headerTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: TOKENS.color.text,
    marginBottom: TOKENS.space.xs,
  },

  // Subtitle or metadata text below the header title.
  headerSubtitle: {
    fontSize: 14,
    color: TOKENS.color.textMuted,
    marginBottom: TOKENS.space.md,
  },

  // ==============================
  // MENU CARDS
  // ==============================

  // Wrapper for FlatList content, adds padding around list items.
  list: {
    padding: TOKENS.space.lg,
  },

  // Individual menu item card (image + info).
  menuCard: {
    backgroundColor: TOKENS.color.card,
    borderRadius: TOKENS.radius.lg,
    overflow: 'hidden',                          // Ensures image corners follow rounded shape
    marginBottom: TOKENS.space.md,
    borderWidth: 1,
    borderColor: '#22232e',
    ...TOKENS.shadow.card,                       // Adds subtle elevation and shadow for depth
  },

  // Menu item image (top of each card) — responsive to screen width.
  menuImage: {
    width: '100%',
    height: Math.min(220, width * 0.55),
  },

  // Placeholder displayed when no image URL is provided.
  menuImagePlaceholder: {
    backgroundColor: '#1a1b23',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Text for placeholder image area.
  menuImagePlaceholderText: {
    color: TOKENS.color.textMuted,
  },

  // Content area containing title, price, and description text.
  menuBody: {
    padding: TOKENS.space.md,
  },

  // Header row within menu body, aligns dish name and price horizontally.
  menuHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Dish name styled prominently.
  menuTitle: {
    color: TOKENS.color.text,
    fontWeight: '800',
    fontSize: 18,
    flex: 1,                                     // Ensures title expands without overlapping price
    paddingRight: TOKENS.space.sm,
  },

  // Price displayed in bold gold for premium look.
  menuPrice: {
    color: TOKENS.color.gold,
    fontWeight: '900',
    fontSize: 18,
  },

  // Description text for each dish.
  menuDesc: {
    color: TOKENS.color.textMuted,
    marginTop: TOKENS.space.xs,
    lineHeight: 20,                              // Improves readability for multi-line text
  },

  // Footer row showing the course badge and "View details" link.
  menuFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: TOKENS.space.md,
  },

  // Small pill-shaped label indicating dish course (e.g., Starter).
  badge: {
    paddingHorizontal: TOKENS.space.md,
    paddingVertical: TOKENS.space.xs,
    borderRadius: 999,                           // Fully rounded capsule
    borderWidth: 1,
    borderColor: '#2b2d3a',
  },

  // Text inside the badge styled in gold.
  badgeText: {
    color: TOKENS.color.gold,
    fontWeight: '700',
    fontSize: 12,
  },

  // "View details" link styled in subtle gold.
  seeMore: {
    color: TOKENS.color.goldSoft,
    fontSize: 12,
  },

  // ==============================
  // FORM STYLES
  // ==============================

  // Main card layout for form fields in AddMenuScreen.
  formCard: {
    margin: TOKENS.space.lg,
    backgroundColor: TOKENS.color.cardAlt,
    padding: TOKENS.space.lg,
    borderRadius: TOKENS.radius.lg,
    borderWidth: 1,
    borderColor: '#242637',
  },

  // Form title styled prominently at top.
  formTitle: {
    color: TOKENS.color.text,
    fontWeight: '900',
    fontSize: 22,
    textAlign: 'center',
    marginBottom: TOKENS.space.xs,
  },

  // Subtitle providing user instructions.
  formSubtitle: {
    color: TOKENS.color.textMuted,
    textAlign: 'center',
    marginBottom: TOKENS.space.lg,
  },

  // Groups each input and its label together with spacing.
  inputGroup: {
    marginBottom: TOKENS.space.md,
  },

  // Label text for each form field.
  inputLabel: {
    color: TOKENS.color.gold,
    fontWeight: '700',
    marginBottom: TOKENS.space.xs,
  },

  // Shared base style for all TextInput fields.
  input: {
    backgroundColor: '#141520',
    borderWidth: 1,
    borderColor: '#26283a',
    color: TOKENS.color.text,
    padding: TOKENS.space.md,
    borderRadius: TOKENS.radius.md,
  },

  // Expanded text area field for longer descriptions.
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',                    // Ensures text starts at the top for better UX
  },

  // Container styling for Picker dropdown field.
  pickerShell: {
    backgroundColor: '#141520',
    borderWidth: 1,
    borderColor: '#26283a',
    borderRadius: TOKENS.radius.md,
    overflow: 'hidden',                          // Clips dropdown edges neatly
  },

  // Text color within the Picker dropdown.
  picker: {
    color: TOKENS.color.text,
  },

  // Helper note providing form guidance below input.
  helperNote: {
    color: TOKENS.color.textMuted,
    fontSize: 12,
    marginTop: 6,
  },

  // ==============================
  // PREVIEW IMAGE STYLES
  // ==============================

  // Image preview area for the AddMenuScreen.
  // Rounded corners and border align with card aesthetics.
  preview: {
    width: '100%',
    height: Math.min(220, width * 0.55),
    borderRadius: TOKENS.radius.md,
    borderWidth: 1,
    borderColor: '#242637',
  },

  // ==============================
  // BUTTON STYLES
  // ==============================

  // Primary action button (e.g., "Add to menu").
  primaryBtn: {
    backgroundColor: TOKENS.color.gold,          // Brand gold for visual prominence
    paddingVertical: TOKENS.space.md,
    borderRadius: TOKENS.radius.md,
    alignItems: 'center',
    ...TOKENS.shadow.card,                       // Adds subtle depth for tap affordance
  },

  // Text for primary button.
  primaryBtnText: {
    color: '#141414',                            // Dark text contrasts against gold
    fontWeight: '900',
    fontSize: 16,
  },

  // Secondary button (e.g., "Clear form") with outlined design.
  ghostBtn: {
    marginTop: TOKENS.space.sm,
    borderWidth: 1,
    borderColor: '#2a2c3d',
    paddingVertical: TOKENS.space.md,
    borderRadius: TOKENS.radius.md,
    alignItems: 'center',
  },

  // Muted text color differentiates it from the main action.
  ghostBtnText: {
    color: TOKENS.color.textMuted,
    fontWeight: '700',
  },
});

export default App;
