import { Text, View } from "react-native"
import NavigationDrawer from "./NavigationDrawer"

const Settings = ()=>{
    return (
        <View>
            <NavigationDrawer title={"Settings"}/>
            <Text>Settings</Text>
        </View>
    )
}

export default Settings