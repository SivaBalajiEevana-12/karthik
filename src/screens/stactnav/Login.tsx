import { StatusBar, StyleSheet, Text, TextInput,TouchableOpacity, View, Alert ,ScrollView, Dimensions} from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/Feather';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
const {width,height}=Dimensions.get('screen')
const Login = (props:any) => {
  const [email, setEmail] = useState(''); 
    const [password, setPassword] = useState(''); 
    const [showPassword, setShowPassword] = useState(false);
    const toggleShowPassword = () => { setShowPassword(!showPassword)}; 
    function handleSubmit()
    {
      if(email=="" || password=="")
      {
        Toast.show({
          type:'error',
          text1:"Error",
          text2:'Fill details',
          visibilityTime:2000
      })
      }else{
        
      const userData={email:email,password:password};
      
      axios.post('http://192.168.1.104:3001/login',userData)
      .then(res => {
        if(res.data.status=="ok")
        {
          AsyncStorage.setItem("token",res.data.data)
          AsyncStorage.setItem("isLoggedIn",JSON.stringify(true))
          props.navigation.replace('in',{visable:true})
        }
        else{
          Alert.alert(JSON.stringify(res.data));
       }
      }).catch(error => {
        console.error(error);
      });     
      }
    }
  return (
    <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false}>
    <View style={{backgroundColor:'#fff', height:height,paddingHorizontal:30}}>
      <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />
      <View style={{width:290,height:61,flexDirection:'column',alignContent:"flex-start",marginTop:210,}}>
      <Text style={styles.heading}>Loging</Text>
      <Text style={styles.descr}>Enter your email and password</Text>
      </View>
      <View style={styles.grp}>
      <Text style={styles.desc}>Email</Text>
      <TextInput placeholder='enter your email' style={styles.df} value={email} onChangeText={setEmail} />
      </View>
      <View style={styles.grp}>
      <Text style={styles.desc}>Password</Text>
      <View style={{
        flexDirection:'row',
        alignItems:'center',
         width:364,
         alignSelf:'flex-start'
      }}><TextInput 
      secureTextEntry={!showPassword} 
      value={password} 
     onChangeText={setPassword}
     style={styles.df} maxLength={12} placeholder="Enter Password" />
    {password.length<1?null:<Icon name={showPassword ? 'eye' : 'eye-off'} 
     size={22} color="#000"  
      onPress={toggleShowPassword} />}
    </View>
    </View>
   <TouchableOpacity style={{width:150,alignSelf:'flex-end'}}><Text style={styles.fp}>Forgot Password?</Text></TouchableOpacity>
    <TouchableOpacity style={styles.btn}  onPress={handleSubmit} ><Text style={{fontWeight:'600',fontSize:18,lineHeight:18,color:'#fff'}}>Log In</Text></TouchableOpacity> 
   <View style={{flexDirection:'row',marginTop:30,alignSelf:'center'}}><Text style={styles.don}>Don't have an account?</Text><TouchableOpacity onPress={()=>props.navigation.replace('Si')}  style={{height:19,marginLeft:4}} ><Text style={{color:'#53B175'}}>Signup</Text></TouchableOpacity></View>
    </View>
    </ScrollView>
  )
}

export default Login

const styles = StyleSheet.create({
    heading:{
        // flex:1, 
        fontSize:26,
        fontWeight:'600',
        lineHeight:29,
        height:31,
        width:95,
        color:'#181725',
        fontFamily:"poppins"
      },
      fp:{fontSize:14,fontFamily:'poppins',color:'#181725',fontWeight:'400',marginTop:15,textAlign:'right'},
      don:{color:'#181725',fontFamily:'Roboto',fontSize:14},
      descr:{
        fontSize:16,
        fontWeight:'400',
        lineHeight:17,
        color:'#7C7C7C',
        marginTop:5,
        fontFamily:"poppins",
        height:17,
        width:290,
      },
      desc:{
        fontSize:16,
        fontWeight:'400',
        color:'#7C7C7C',
        fontFamily:"poppins"
      },
      grp:{marginTop:40,alignSelf:'flex-start',height:78,width:364, borderBottomWidth:1, borderColor:"#B6B6B6",},
      btn:{
        height:56,
        width:364,
        backgroundColor:'#05BC66',
        alignItems:'center',
        justifyContent:'center',
        marginTop:30,
        borderRadius:10,
        alignSelf:'center'
      },
      df:{
        fontWeight:"bold",
        fontSize:18,
        marginTop:10,
        fontFamily:"poppins",
        alignSelf:'flex-start',
        width:340
      },
})


