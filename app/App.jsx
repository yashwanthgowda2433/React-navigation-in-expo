import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import * as React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import EditProfile from './components/EditProfile';
import Profile from './components/Profile';
import DetailsScreen from './pages/DetailsScreen';
import HomeScreen from './pages/HomeScreen';

const Stack = createStackNavigator();
const AppDrawer = createDrawerNavigator();

export function HomeStack() {
    return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen}/>
        <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
    )
}

export default function App() {
    return (
        <SafeAreaProvider>

            <AppDrawer.Navigator screenOptions={{ headerShown: false }}>
                <AppDrawer.Screen name="Home Page" component={HomeStack} />
                <AppDrawer.Screen name="Profile" component={Profile} />
                <AppDrawer.Screen name="Edit Profile" component={EditProfile} />

            </AppDrawer.Navigator>
        </SafeAreaProvider>
    );
}
