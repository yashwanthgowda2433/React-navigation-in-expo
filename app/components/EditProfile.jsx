import { useState } from "react"
import { StyleSheet, Text, View } from "react-native"
import { TextInput } from "react-native-gesture-handler"
import { SafeAreaView } from "react-native-safe-area-context"
import NavigationDrawer from "./NavigationDrawer"

const EditProfile = () => {
    const [name, setName] = useState();
    const [email, setEmail] = useState();
    

    return (
        <SafeAreaView>
            <NavigationDrawer title={"Edit Profile"} />
            <View style={styles.container}>
                <Text style={styles.heading}>Edit Your Profile</Text>
                <View style={styles.formRow}>
                    <View style={styles.formColumn}>
                        <Text>Name</Text>
                        <TextInput style={styles.inputContainer} value={name} onChange={(val)=>{setName(val)}}/>
                    </View>
                </View>
                <View style={styles.formRow}>
                    <View style={styles.formColumn}>
                        <Text>Email</Text>
                        <TextInput style={styles.inputContainer} value={email} onChange={(val)=>{setEmail(val)}}/>
                    </View>
                </View>


            </View>
        </SafeAreaView>
    )
}

export default EditProfile

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#f6f6f6",
        width: '100%',
        height: '100%',
        padding: 10
    },
    heading: {
        fontWeight:700,
        fontSize:16,
        textAlign:"center"
    },
    formRow: {
        flexDirection:"row",
        margin:5,
        borderRadius: 5,
        borderWidth:1,
        borderColor:"#434141ff",
        padding:5
    }
})