import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import MapScreen from '../screens/MapScreen';
import SearchScreen from '../screens/SearchScreen';
import UploadScreen from '../screens/UploadScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LocationScreen from '../screens/LocationScreen';

const Stack = createNativeStackNavigator();

const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen as any} />
      <Stack.Screen name="Map" component={MapScreen as any} />
      <Stack.Screen name="Search" component={SearchScreen as any} />
      <Stack.Screen name="Upload" component={UploadScreen as any} />
      <Stack.Screen name="Profile" component={ProfileScreen as any} />
      <Stack.Screen name="Location" component={LocationScreen as any} />
    </Stack.Navigator>
  );
};

export default RootNavigator;
