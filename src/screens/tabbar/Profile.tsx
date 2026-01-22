import { StyleSheet, Text,Image, View,ScrollView,TouchableOpacity, Alert, Dimensions } from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/AntDesign';
import Icon1 from 'react-native-vector-icons/Feather'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/Ionicons'
import Icon4 from 'react-native-vector-icons/SimpleLineIcons'
import Icon5 from 'react-native-vector-icons/MaterialIcons'
import Icon6 from 'react-native-vector-icons/Octicons'
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
const { width, height } = Dimensions.get('screen');
const Profile = (props:any) => {
  interface UserData {
    name: string;
    email:string;
  }
  const [userData, setUserData] = useState<UserData | null>(null);
  const dta={name: "kk",email:"kk@gmail.com"}
  function SignOut(){
    AsyncStorage.setItem("isLoggedIn",'');
    AsyncStorage.setItem("token",'');
    props.navigation.replace('log');
  }
  async function get() {
    const token = await AsyncStorage.getItem('token');
      axios
        .post('http://192.168.1.104:3001/userdata',{token: token})
        .then(res => {
          console.log(res.data);
          setUserData(res.data.data);
          // if(res.data.status!='ok')
          // {
          //   setUserData(dta)
          // }
        }).catch(Error)
        { setUserData(dta)};
  }
  useEffect(() => {
    get();
  }, []);
  return (
    <>
     <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false} >
      <View style={styles.ab}>
       <View style={styles.hg}>
        <Image style={styles.fd} source={require("../assets/images.jpg")}/>
        <View style={styles.dm}>
          <View style={{flexDirection:"row"}}>
          <Text style={{fontSize:20,fontWeight:"bold",fontFamily:"Poppins"}}>{userData?.name}</Text>
          <Icon6 name='pencil' color="#53B175"  size={18}style={{marginLeft:20,marginTop:5}}  onPress={()=>{props.navigation.navigate("am")}}/>
          </View>
          <Text style={{fontSize:18,fontWeight:"500",fontFamily:"Poppins"}}>{userData?.email}</Text>
        </View>
       </View>
       <TouchableOpacity
       onPress={()=>props.navigation.navigate('o')}
       >
       <View style={styles.km}>
          <Icon1 name='shopping-bag' size={25} />
          <Text style={styles.mn}>Orders</Text>
          <Icon name='right' size={20} style={styles.kk} />
        </View>
        </TouchableOpacity >
        <TouchableOpacity
         onPress={()=>props.navigation.navigate('am')}
         >
        <View style={styles.km}>
        <Icon2 name='card-account-details-outline' size={25} />
          <Text style={styles.mn}>About me</Text>
          <Icon name='right' size={20} style={styles.kk} />
        </View>
        </TouchableOpacity>
        <TouchableOpacity  onPress={()=>props.navigation.navigate('aa')}>
       <View style={styles.km}>
          <Icon3 name='location-outline'   color={"#5A5A5A"} size={25} />
          <Text style={styles.mn}>Delivery Address</Text>
          <Icon name='right' size={20} style={styles.kk} />
        </View>
        </TouchableOpacity>
        <TouchableOpacity>
        <View style={styles.km}>
          <Icon name='creditcard' size={25} />
          <Text style={styles.mn}>Payment Methods</Text>
          <Icon name='right' size={20} style={styles.kk} />
        </View>
        </TouchableOpacity>
        <TouchableOpacity>
        <View style={styles.km}>
          <Icon3 name='ticket-outline'   color={"#5A5A5A"} size={25} />
          <Text style={styles.mn}>Promo Code</Text>
          <Icon name='right' size={20} style={styles.kk} />
        </View>
        </TouchableOpacity>
        <TouchableOpacity 
        onPress={()=>props.navigation.navigate('n')}
        >
        <View style={styles.km}>
          <Icon4 name='bell' size={25} />
          <Text style={styles.mn}>Notifications</Text>
          <Icon name='right' size={20} style={styles.kk} />
        </View>
        </TouchableOpacity>
        <TouchableOpacity>
        <View style={styles.km}>
        <Icon3 name='help-circle-outline'   color={"#5A5A5A"} size={30} />
          <Text style={styles.mn}>Help</Text>
          <Icon name='right' size={20} style={styles.kk} />
        </View>
        </TouchableOpacity>
        <TouchableOpacity>
        <View style={styles.km}>
          <Icon name='exclamationcircleo' size={22} />
          <Text style={styles.mn}>About</Text>
          <Icon name='right' size={20} style={styles.kk} />
        </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.lk} onPress={SignOut }>
          <Icon5 name='logout'color="#53B175" style={{position:'absolute',left:20}} size={22} />
          <Text style={{color:"#53B175",fontSize:18,fontFamily:"bold"}}>Log Out</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </>
  );
};
export default Profile;

const styles = StyleSheet.create({
  ab: {
    backgroundColor:'white',
    height:900
  },
  km:{
     borderBottomWidth:1,
     borderColor:"#E2E2E2",
     paddingLeft:25,
     height:60,
     width:width,
     alignItems:'center',
     flexDirection:"row"
  },
  kk:{
   position:"absolute",
   right:20,
   top:18,
   color:"#5A5A5A"
  },
  mn:{
     color:"#5A5A5A",
     fontFamily:"Poppins",
     fontSize:18,
     marginLeft:20
  },
  bc: {
    fontSize: 30,
    color:"#181725"
  },
  hg:{
     flexDirection:'row',
     paddingLeft:20,
     paddingTop:50,
     paddingBottom:30,
     borderBottomWidth:1,
     borderColor:"#E2E2E2"
  },
  dm:{
      flexDirection:'column',
      marginTop:5,
      marginLeft:10
  },
  fd:{
    height:64,
    width:64,
    borderRadius:32
  },
  lk:{backgroundColor:"#F2F3F2",borderRadius:20,marginHorizontal:20,marginVertical:52,height:55,justifyContent:"center",alignItems:"center",flexDirection:"row"}
});
