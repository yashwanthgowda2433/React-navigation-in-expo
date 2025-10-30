import { Text } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import NavigationDrawer from "./NavigationDrawer"

const Profile = () => {
    return (
        <SafeAreaView>
            <NavigationDrawer title={"Profile"}/>
            
                <Text>Profile</Text>
            
        </SafeAreaView>
    )
}

export default Profile