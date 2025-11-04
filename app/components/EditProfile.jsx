import { useState } from "react"
import { KeyboardAvoidingView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import { SafeAreaView } from "react-native-safe-area-context"
import NavigationDrawer from "./NavigationDrawer"

const EditProfile = () => {
    const [name, setName] = useState();
    const [email, setEmail] = useState();

    const submitForm = async () => {
        console.log("Name : " + name),
            console.log("Email : " + email)
    }


    return (
        <SafeAreaView>
            <NavigationDrawer title={"Edit Profile"} />
            <KeyboardAvoidingView style={styles.container}>
                <Text style={styles.heading}>Edit Your Profile</Text>
                <View style={styles.formRow}>
                    <View style={styles.formColumn}>
                        <Text>Name</Text>
                        <TextInput style={styles.inputContainer} value={name} onChangeText={(val) => { setName(val) }} />
                    </View>
                </View>
                <View style={styles.formRow}>
                    <View style={styles.formColumn}>
                        <Text>Email</Text>
                        <TextInput style={styles.inputContainer} value={email} onChangeText={(val) => { setEmail(val) }} />
                    </View>
                </View>
                <TouchableOpacity style={styles.button} onPress={() => { submitForm() }}>
                    <Text>Submit</Text>
                </TouchableOpacity>


            </KeyboardAvoidingView>
        </SafeAreaView>
    )
}

export default EditProfile

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#f6f6f6",

        padding: 10,
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center",
        height:"100%"
    },
    heading: {
        fontWeight: 700,
        fontSize: 16,
        textAlign: "center"
    },

    formRow: {
        flexDirection: "row",
        // margin:5,
        // borderRadius: 5,
        // borderWidth:1,
        // borderColor:"#434141ff",
        padding: 5
    },
    formColumn: {
        flex: 1,
        height: 70
    },
    inputContainer: {
        flex: 1,
        fontSize: 16,
        borderRadius: 5,
        borderColor: "#434141ff",
        borderWidth: 2,
        color: "#444"
    },
    button: {
        borderRadius: 5,
        backgroundColor: "lightblue",
        padding: 15,
        margin: 5,
        flexDirection: "row",
        width: "98%",
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center"
    }
})