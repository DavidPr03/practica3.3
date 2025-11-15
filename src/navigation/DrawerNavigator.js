import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import FormsScreen from '../screens/FormsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DisplayScreen from '../screens/DisplayScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#8e0909b5' }, 
        headerTintColor: '#fff', 
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        headerTitleAlign: 'left', 
        headerTitle: 'Tadeo David Prieto Delgado',
        drawerActiveTintColor: '#680b0bff',
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: '500',
        },
      }}
    >
      <Drawer.Screen
        name="Forms"
        component={FormsScreen}
        options={{ drawerLabel: 'Forms' }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ drawerLabel: 'Profile' }}
      />
      <Drawer.Screen
        name="Display"
        component={DisplayScreen}
        options={{ drawerLabel: 'Display' }}
      />
    </Drawer.Navigator>
  );
}
