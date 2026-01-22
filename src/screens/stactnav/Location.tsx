import { StyleSheet, Text, View,StatusBar,Image,TouchableOpacity, TextInput ,ScrollView, Alert, Dimensions} from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign';
import React, { useState } from 'react'
import { Picker } from '@react-native-picker/picker';
const {width,height}=Dimensions.get('screen');

const Location = (props:any) => {
  const [selectedLanguage,setSelectedLanguage]=useState('');
  const [vlg,setVlg]=useState('');
  function handle()
  {
    if(vlg=='' && selectedLanguage==""||selectedLanguage=="Choose your district")
    {
      Alert.alert("Fill location details")
    }else if(selectedLanguage==""||vlg=='')
    {
      Alert.alert("Fill all credentials")
    }else
    {
      props.navigation.replace('Lo')
    }
  }
  return (
    <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false}>
    <View  style={{backgroundColor:'#fff', height:height,paddingHorizontal:30}}>
     <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />
     <Icon name='left' size={25} style={styles.nbk} onPress={()=>props.navigation.goBack('Otp')}/>
     <Image style={styles.img} source={require("../assets/loc.png")}/>
     <View style={{height:101,width:360,position:'absolute',top:330.65,left:15.19,}}>
     <Text style={styles.heading}>Select Your Location</Text>
     <Text style={styles.descr}>Switch on your location to stay in tune with what's happening in your area  </Text>
     </View>
     <View style={styles.zone}>
     <Text style={styles.drd}>Your District</Text>
     <View style={styles.pickerContainer}>
     <Picker style={{marginLeft:-10}}
      selectedValue={selectedLanguage}
      onValueChange={(item)=>(setSelectedLanguage(item))} 
      >
        <Picker.Item label="Choose your district" value="Srikakulam" style={styles.sk}/>
        <Picker.Item label="Srikakulam" value="Srikakulam"style={styles.sk}/>
        <Picker.Item label="Vijayanagaram" value="Vijayanagaram"style={styles.sk}/>
        <Picker.Item label="Visakhapatnam" value="Visakhapatnam"style={styles.sk}/>
        <Picker.Item label="East Godavari" value="East Godavari"style={styles.sk}/>
        <Picker.Item label="West Godavari" value="West Godavari"style={styles.sk}/>
        <Picker.Item label="Krishna" value="Krishna"style={styles.sk}/>
        <Picker.Item label="Guntur" value="Guntur"style={styles.sk}/>
        <Picker.Item label="Prakasham" value="Prakasham"style={styles.sk}/>
        <Picker.Item label="Nellore" value="Nellore"style={styles.sk}/>
        <Picker.Item label="Chittoor" value="Chittoor"style={styles.sk}/>
        <Picker.Item label="Kadapa" value="Kadapa"style={styles.sk}/>
        <Picker.Item label="Kurnool" value="Kurnool"style={styles.sk}/>
        <Picker.Item label="Ananthapuram" value="Ananthapuram"style={styles.sk}/>
      </Picker>
      </View>
      </View>
      <View style={[styles.zone,{marginTop:30}]}>
     <Text style={styles.drd}>Your Village</Text>
     <TextInput placeholder='enter your village' defaultValue={vlg} onChangeText={setVlg} style={styles.kk}/>
     </View>
    <TouchableOpacity style={styles.btn} onPress={handle}><Text style={{fontSize:20,color:'#fff'}}>Submit</Text></TouchableOpacity>  
    </View>
    </ScrollView>
  )
}
export default Location

const styles = StyleSheet.create({
    img:{
      top: 49.8,
      alignSelf:'center'
      },
      heading:{
        // flex:1,
        fontSize:27,
        fontWeight: '700',
        color: '#000000',
        height:61,
        width:290,
        left:45,
        lineHeight:29,
        fontFamily:'Century Gothic',
        textAlign:'center',
      },
      descr:{
        fontSize: 17,
        fontWeight: '500',
        color: '#7C7C7C',
        fontFamily: 'Poppins',
        lineHeight:17,
        textAlign:'center',
        height:57,
        width:380,
        top:0
      },
      btn:{
        height:56,
        width:360,
        alignSelf:'center',
        fontWeight:'bold',
        backgroundColor:'#05BC66',
        alignItems:'center',
        justifyContent:'center',
        top:270,
        borderRadius:10,
      },
      nbk:{
        width:25,
        marginVertical:20,
        alignSelf:'flex-start',
        color:'black',
        left:-10
      },
      drd:{
        fontSize:16,
        color:'#7C7C7C',
        fontFamily: 'Poppins',
        fontWeight: '500',
        lineHeight: 29,
        letterSpacing: 0,
        textAlign: 'left'

      },
      zone:{
        width: 360,
        height: 78.55,
        top: 221,
       alignSelf:'flex-start',
       borderBottomWidth: 1,
       borderBottomColor: '#B6B6B6',
      },
      pickerContainer: {
        fontSize:18,
        fontFamily:'Poppins',
        alignContent:'flex-start'
      },
      kk:{
        fontWeight:'bold',
        fontSize:20
      },
      sk:{
        fontFamily:"Poppins",
        fontSize:18,
        fontWeight:'bold'
      }
      
    })