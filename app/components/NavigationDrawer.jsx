import { useNavigation } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const NavigationDrawer = (props) => {
    const navigation = useNavigation();
    return (
        <View style={{
                    padding: 15,
                    backgroundColor: "#6997eeff",
                    borderBottomWidth: 1,
                    borderColor: "#ddd",
                    flexDirection:"row"
                }}>
            <TouchableOpacity
                onPress={() => navigation.openDrawer()}
                
            >
                <Text style={{ fontSize: 16,color:"#fff" }}>☰</Text>
            </TouchableOpacity>
            <Text style={{ fontSize: 16,marginLeft:10,color:"#fff" }}> {props?.title}</Text>
        </View>

    )
}

export default NavigationDrawer