import { StyleSheet, Text, TextInput, View,StatusBar,TouchableOpacity, ScrollView, Alert, Dimensions } from 'react-native'
import React,{useState} from 'react'
import Icon from 'react-native-vector-icons/AntDesign';
import PhoneInput from "react-native-phone-number-input";
import Toast from 'react-native-toast-message';
const API_ENDPOINT = 'http://192.168.1.104:3001/generate-otp';
const{width,height}=Dimensions.get('screen');
const Mobile = (props:any) => {
  const [value, setValue] = useState("");
  const handleGenerateOtp = async () => {
    if( value==''){
      Alert.alert("Mobile number required")
     }
     else  if(value.length>10||value.length<10)
    {
      Alert.alert("Enter correct Mobile number")
    }
    else{
    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobileNumber: value,
        }),
      });
      if (!response.ok) {
        Alert.alert('Failed to generate OTP');
      }else{
      const data = await response.json();
      const otp = data.otp;
      props.navigation.navigate('Otp', { otp: otp,number:value });
      Toast.show({
        type:'success',
        text1:"Success",
        text2:'Otp sent to your mobile number',
        visibilityTime:2000
    })
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to generate OTP. Please try again.');
    }
  }
  };
  return (
    <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false}>
      <View style={{backgroundColor:'#fff', height:height,paddingHorizontal:30}}>
          <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />
          <Icon name='left' size={25} style={styles.nbk} onPress={()=>props.navigation.goBack('Second')}/>
          <Text style={styles.heading}>Enter your mobile number</Text>
          <Text style={styles.descr}> Mobile Number</Text>
          <View style={styles.mb}><PhoneInput
            defaultValue={value}
            defaultCode="IN"
            layout="second"
            placeholder='enter mobile number'
            onChangeText={(text) => {
              setValue(text);
            }}
            withDarkTheme = {true}
            /></View>
          <TouchableOpacity style={styles.btn} onPress={handleGenerateOtp}><Text style={{ textAlign: 'center' }}><Icon name='right' size={25} color={'#fff'} /></Text></TouchableOpacity>     
      </View>
      </ScrollView>
  )
}
export default Mobile
const styles = StyleSheet.create({
    heading:{
        // flex:1,
        fontSize:25,
        fontWeight:'700',
        color:'#181725',
        alignSelf:'flex-start',
        marginTop:25,
        fontFamily:'Century Gothic',
        lineHeight:29
      },
      descr:{
        fontSize:17,
        fontWeight:'400',
        color:'#7C7C7C',
        alignSelf:'flex-start',
        marginTop:27,
        lineHeight:29,
        fontFamily:'Poppins'
      },
      mb:{
        borderBottomWidth:1,
        alignSelf:'flex-start',
        fontWeight:'400',
        fontSize:18,
        lineHeight:29,
        width:330,
        borderColor:'#B6B6B6',
        fontFamily:'Poppins',
      },
      btn :
      {
        backgroundColor:'#05BC66',
        width:70,
        height:70,
        alignSelf:'flex-end',
        marginTop:195,
        justifyContent:'center',
        borderRadius:35,
        alignItems:'center'
       
      },
      nbk:{ 
        width:25,
        marginVertical:20,
        alignSelf:'flex-start',
        color:'black',
        left:-10
      }
})