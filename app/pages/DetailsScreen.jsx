import { Text, TouchableOpacity, View } from 'react-native';

const DetailsScreen = (props) => {
    return (
        <View style={{ backgroundColor: "#fff", width: "100%", height: "100%", flex: 1, justifyContent: "center", alignContent: "center", alignItems: "center" }}>

            <Text>Details Page</Text>
            <TouchableOpacity onPress={() => { props.navigation.goBack() }} style={{ padding: 10, backgroundColor: "grey" }}>
                <Text>Home</Text>
            </TouchableOpacity>
        </View>
    )
}

export default DetailsScreen;