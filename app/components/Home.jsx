import React from "react";
import { Text, View } from "react-native";
import NavigationDrawer from "./NavigationDrawer";

/**
 * Home component
 *
 * Usage:
 *  <Home title="Welcome" initialCount={0} />
 */
export default function Home() {
    

    return (
        <View>
            <NavigationDrawer title={"Home"}/>
            <Text>HOme Tab</Text>
        </View>
    );
}
