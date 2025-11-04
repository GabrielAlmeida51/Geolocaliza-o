import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

// Importar todas as telas
import TelaPrincipal from './src/screens/TelaPrincipal';
import TelaAPI1 from './src/screens/TelaAPI1';
import TelaAPI2 from './src/screens/TelaAPI2';
import TelaAPI3 from './src/screens/TelaAPI3';
import TelaLocalizacoesSalvas from './src/screens/TelaLocalizacoesSalvas';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;

              if (route.name === 'Principal') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Nominatim') {
                iconName = focused ? 'public' : 'public-outline';
              } else if (route.name === 'OpenCage') {
                iconName = focused ? 'location-on' : 'location-on-outline';
              } else if (route.name === 'LocationIQ') {
                iconName = focused ? 'map' : 'map-outline';
              } else if (route.name === 'Salvos') {
                iconName = focused ? 'bookmark' : 'bookmark-outline';
              }

              return <MaterialIcons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: '#999',
            headerShown: false,
            lazy: true
          })}
        >
          <Tab.Screen 
            name="Principal" 
            component={TelaPrincipal}
            options={{
              tabBarLabel: 'Início'
            }}
          />
          <Tab.Screen 
            name="Nominatim" 
            component={TelaAPI1}
            options={{
              tabBarLabel: 'Nominatim'
            }}
          />
          <Tab.Screen 
            name="OpenCage" 
            component={TelaAPI2}
            options={{
              tabBarLabel: 'OpenCage'
            }}
          />
          <Tab.Screen 
            name="LocationIQ" 
            component={TelaAPI3}
            options={{
              tabBarLabel: 'LocationIQ'
            }}
          />
          <Tab.Screen 
            name="Salvos" 
            component={TelaLocalizacoesSalvas}
            options={{
              tabBarLabel: 'Salvos'
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}