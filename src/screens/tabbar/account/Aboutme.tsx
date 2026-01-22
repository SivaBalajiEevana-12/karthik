import { StyleSheet,TouchableOpacity, Text, View, ScrollView, } from 'react-native'
import React, { useEffect, useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/Fontisto'
import Icon4 from 'react-native-vector-icons/Feather'
import Icon5 from 'react-native-vector-icons/Octicons'
import { TextInput } from 'react-native'
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'
const Aboutme = (props:any) => {
    const [cpassword,setcpassword]=useState('Current password')
    const [npassword,setnpassword]=useState('New password')
    const [vpassword,setvpassword]=useState('Confirm password')
    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => { setShowPassword(!showPassword)}; 
    interface UserData {
        name: string;
        mobile:string;
        email:string;
      }
      const [userData, setUserData] = useState<UserData | null>(null);
      const data={name: "kk",email:"kk@gmail.com",mobile:"8247720902"}
      async function get() {
        const token = await AsyncStorage.getItem('token');
          axios
            .post('http://192.168.1.104:3001/userdata',{token: token})
            .then(res => {
              setUserData(res.data.data);
            //   if(res.data.status!='ok')
            //   {
            //      setUserData(data)
            //   }
            }).catch(Error)
            { setUserData(data)};;
      }
      useEffect(() => {
        get();
      }, []);
  return (
    <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false} >

          <View style={styles.dm}>
              <TouchableOpacity style={{ position: 'absolute', left: 15 }} onPress={() => props.navigation.goBack('account')}><Icon name='arrowleft' size={28} style={{ color: "#000000", }} /></TouchableOpacity>
              <Text style={styles.mn}>About me</Text>
          </View>
          <View style={{paddingHorizontal:17}}>
          <View style={{ marginTop:35}}>
              <Text style={styles.mn}>Personal Details</Text>
            <View style={[styles.jd, {marginTop:20}]}>
                <Icon2 name='account-circle-outline' color={"#868889"} size={28}/><Text style={[styles.fr,{left:15}]}>{userData?.name}</Text>
            </View>
            <View style={[styles.jd, {marginTop:5}]}>
                <Icon3 name='email' color={"#868889"} size={26}/><Text style={[styles.fr,{left:15}]}>{userData?.email}</Text>
            </View>
            <View style={[styles.jd, {marginTop:5}]}>
                <Icon4 name='phone' color={"#868889"}  size={26}/><Text style={[styles.fr,{left:15}]}>+91 {userData?.mobile}</Text>
            </View>
          </View>
          <View style={{ marginTop:35}}>
              <Text style={styles.mn}>Change Password</Text>
            <View style={[styles.jd, {marginTop:20}]}>
                <Icon5 name='lock' color={"#868889"} size={26}/><TextInput value={cpassword} onChangeText={setcpassword} style={styles.ip}/>
            </View>
            <View style={[styles.jd, {marginTop:5}]}>
            <Icon5 name='lock' color={"#868889"} size={26}/>
                <TextInput
                    secureTextEntry={!showPassword}
                    value={npassword}
                    style={styles.ip}
                    maxLength={12}
                    placeholder="Enter Password"
                    onChangeText={setnpassword}
                />
                <Icon4
                    name={showPassword ? 'eye' : 'eye-off'}
                    size={24}
                    color="#868889"
                    style={styles.ok}
                    onPress={toggleShowPassword}
                />
            </View>
            <View style={[styles.jd, {marginTop:5}]}>
            <Icon5 name='lock' color={"#868889"} size={26}/><TextInput value={vpassword} onChangeText={setvpassword} style={styles.ip}/>
            </View>
          </View>
          </View>
          <TouchableOpacity style={{height:60,width:380,backgroundColor:"#53B175",justifyContent:'center',alignItems:"center",borderRadius:3,marginTop:152,marginHorizontal:17}}><Text style={{fontSize:15,fontFamily:'Poppins',color:"#FFF"}}>Save  settings</Text></TouchableOpacity>
       </ScrollView>
  )}
      
export default Aboutme

const styles = StyleSheet.create({
     dm:{
        height:120,
        position:"relative",
        top:0,
        left:0,
        right:0,
        backgroundColor:"#FFFFFF",
        alignItems:"center",
        justifyContent:'center',
        flexDirection:'row'

    },
    mn:{
        fontFamily:'Poppins',
        fontSize:20,
        color:"#000000",
        fontWeight:'700',
    },
    jd:{
        flexDirection:'row',
        backgroundColor:'#FFFFFF',
        height:60,
        width:380,
        alignItems:'center',
        paddingLeft:15
    },
    fr:{
        fontFamily:'Poppins',fontSize:18,fontWeight:'500',color:'#868889'
    },
    ip:{
        height:60,
        backgroundColor:'#FFFFFF',
        marginLeft:15,
        fontFamily:'Poppins',
        color:'#868889',
        fontSize:18

    },
    ok:{
        position:"absolute",
        right:15
    }
})
