import { createDrawerNavigator } from '@react-navigation/drawer';
import EditProfile from './EditProfile';
import Profile from './Profile';



const AppDrawer = createDrawerNavigator();

const Drawer =()=>{
    return (
        <AppDrawer.Navigator>

            <AppDrawer.Screen name="Profile" component={Profile}/>
            <AppDrawer.Screen name="Edit Profile" component={EditProfile}/>

        </AppDrawer.Navigator>
    )
}
export default Drawer