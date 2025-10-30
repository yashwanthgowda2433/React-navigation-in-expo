import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Home from '../components/Home';
import Settings from '../components/Settings';

const Tab = createBottomTabNavigator();

function HomeTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#007bff',
                tabBarInactiveTintColor: '#555',
            }}
        >
            <Tab.Screen
                name="Home"
                component={Home}
            // options={{
            //   tabBarIcon: ({ color, size }) => (
            //     <Icon name="home" size={size} color={color} />
            //   ),
            // }} 
            />
            <Tab.Screen
                name="Settings"
                component={Settings}

            />
        </Tab.Navigator>
    );
}

const HomeScreen = (props) => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={{flex:1}}>
            
                    <HomeTabs />
               
        </SafeAreaView>
    );
};

export default HomeScreen;
