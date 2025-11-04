import { Formik } from "formik";
import { Button, StyleSheet, Text, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from 'yup';
import NavigationDrawer from "./NavigationDrawer";

const Profile = () => {

    const profileValidationSchema = Yup.object().shape({
        name: Yup.string().matches(/^[A-Za-z ]+$/).required('Name is required'),
        email: Yup.string().email('Please enter valid email').required('Email is required'),
        password: Yup.string().min(6, ({ min }) => `Password must be at least ${min} characters`).required('Password is required'),
    });
    return (
        <SafeAreaView>
            <NavigationDrawer title={"Profile"} />
            <Text style={styles.heading}>Profile</Text>

            <Formik
                initialValues={{ name: '', email: '', password: '' }}
                validationSchema={profileValidationSchema}
                onSubmit={values => console.log(values)}
            >
                {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    errors,
                    touched,
                }) => (
                    <>
                        <View style={styles.formRow}>
                            <View style={styles.formColumn}>
                                <Text>Name</Text>
                                <TextInput style={styles.inputContainer} value={values.name} onChangeText={handleChange("name")} />
                                {touched.name && errors.name && (<Text style={styles.error}>{errors.name}</Text>)}
                            </View>
                        </View>
                        <View style={styles.formRow}>
                            <View style={styles.formColumn}>
                                <Text>Email</Text>
                                <TextInput style={styles.inputContainer} value={values.email} onChangeText={handleChange("email")} keyboardType="email" />
                                {touched.email && errors.email && (<Text style={styles.error}>{errors.email}</Text>)}

                            </View>
                        </View>
                        <View style={styles.formRow}>
                            <View style={styles.formColumn}>
                                <Text>Password</Text>
                                <TextInput style={styles.inputContainer} value={values.password} onChangeText={handleChange("password")} secureTextEntry />
                                {errors.password && (<Text style={styles.error}>{errors.password}</Text>)}

                            </View>
                        </View>
                        <Button title="Submit" onPress={handleSubmit} />
                    </>
                )}

            </Formik>

        </SafeAreaView>
    )
}

export default Profile

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#f6f6f6",

        padding: 10,
        justifyContent: "center",
        alignContent: "center",
        alignItems: "center",
        height: "100%"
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
        minHeight: 120,
        padding: 5
    },
    formColumn: {
        flex: 1,
        height: 70
    },
    inputContainer: {
        fontSize: 16,
        borderRadius: 5,
        borderColor: "#434141ff",
        borderWidth: 2,
        color: "#444"
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 10,
        borderRadius: 8,
        marginBottom: 10,
    },
    error: {
        color: "red",
        marginBottom: 10,
    },
})