// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import BookingScreen from './src/screens/BookingScreen';
// import LoginScreen from './src/screens/LoginScreen';
// import HomeScreen from './src/screens/HomeScreen';
// import RegisterScreen from './src/screens/RegisterScreen';

// const Stack = createNativeStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Register">
//         <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Inscription' }} />
//         <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Réserver' }} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }



import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons'; // Pour les icônes
import MyBookingsScreen from './src/screens/MyBookingsScreen';
import HomeScreen from './src/screens/HomeScreen';
import BookingScreen from './src/screens/BookingScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';

const ProfileScreen = () => <View><Text>Mon Profil</Text></View>;
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'Accueil') iconName = 'airplane';
          else if (route.name === 'Profil') iconName = 'person';
          
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#1a2a6c',
        tabBarInactiveTintColor: 'gray',
        headerShown: false, // On cache le header du tab pour utiliser celui du stack
      })}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} options={{ tabBarIcon: ({color}) => <Ionicons name="airplane" size={24} color={color} /> }} />
      <Tab.Screen name="Mes Vols" component={MyBookingsScreen}  options={{ tabBarIcon: ({color}) => <Ionicons name="briefcase" size={24} color={color} /> }} />
      <Tab.Screen name="Profil" component={ProfileScreen} options={{ tabBarIcon: ({color}) => <Ionicons name="person" size={24} color={color} /> }} />
    </Tab.Navigator>
      
         
  );
}

export default function App() {
  return (
    <NavigationContainer>
      
       <Stack.Navigator initialRouteName="Register">
        <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Inscription' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Réserver mon vol' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


