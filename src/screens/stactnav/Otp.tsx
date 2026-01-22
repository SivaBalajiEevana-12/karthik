import { StyleSheet, Text, TextInput, View,StatusBar,TouchableOpacity, ScrollView, Alert, Dimensions } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign';
import axios from 'axios';
import Toast from 'react-native-toast-message';
const{width,height}=Dimensions.get('screen');
function Otp(props: any) {
  const [value, setValue] = useState('');
  const { otp,number } = props.route.params;
  const [generatedOtp, setGeneratedOtp] = useState(otp);
  function handleVerifyOtp() {
    if (value == generatedOtp) {
      Toast.show({
        type:'success',
        text1:"Successfull",
        text2:'Verification completed',
        visibilityTime:2000
    })
      props.navigation.navigate('Loc');
    } else {
      Alert.alert('Error', 'Incorrect OTP. Please try again.');
      setValue('')
    }
  }
  async function resend()
   {
    const API_ENDPOINT = 'http://192.168.1.104:3001/generate-otp';
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        mobileNumber: number,
      }),
    });
    if (!response.ok) {
      Alert.alert('Failed to generate OTP');
    }
    Toast.show({
      type:'success',
      text1:"Success",
      text2:'Otp sent to your mobile number',
      visibilityTime:2000
  })
    const data = await response.json();
    var code = data.otp;
    setGeneratedOtp(code)
   }
  return (
    <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false}>
      <View style={{ backgroundColor: '#fff', height:height,paddingHorizontal:30 }}>
        <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />
        <Icon name='left' size={25} style={styles.nbk} onPress={() => props.navigation.goBack('Mobile')} />
        <Text style={styles.heading}>Enter your 4-digit code</Text>
        <Text style={styles.descr}> Code</Text>
        <TextInput value={value} keyboardType='number-pad' placeholder='- - - -' textAlign='left' style={styles.input} maxLength={4} onChangeText={text => setValue(text)} />
        <View style={{flexDirection:'row',marginTop:250,width:340,justifyContent:'space-between'}}>
        <TouchableOpacity style={{height:25}}onPress={resend}><Text style={styles.rc}>Resend code</Text></TouchableOpacity><TouchableOpacity style={styles.btn} onPress={handleVerifyOtp}><Text><Icon name='right' size={25} color={'#fff'} /></Text></TouchableOpacity>
      </View></View>
    </ScrollView>
  );
}
export default Otp
const styles = StyleSheet.create({
    heading:{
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
      input:{
        borderBottomWidth:1,
        alignSelf:'flex-start',
        fontWeight:'400',
        fontSize:18,
        lineHeight:29,
        width:340,
        color:'#181725',
        borderColor:'#B6B6B6',
        letterSpacing:5
      },
      btn :
      {
        backgroundColor:'#05BC66',
        width:70,
        height:70,
        marginTop:-20,
        borderRadius:35,
        alignItems:'center',
        justifyContent:'center',
        right:-10
        },
      rc:{
        color:'#53B175',
        fontSize:18,
        fontFamily:'Poppins',
        fontWeight:'700',
        lineHeight:29
      },
      nbk:{
        width:25,
        marginVertical:20,
        alignSelf:'flex-start',
        color:'black',
        left:-10
      }
})