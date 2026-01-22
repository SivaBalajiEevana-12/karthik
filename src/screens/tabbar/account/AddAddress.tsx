import {  ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon3 from 'react-native-vector-icons/Fontisto'
import Icon4 from 'react-native-vector-icons/Feather'
import Icon5 from 'react-native-vector-icons/Ionicons'
const {width,height}=Dimensions.get('screen')
export default function AddAddress(props:any) {
const [name,setName]=useState('')
const [Email,setEmail]=useState('')
const [Mobile,setMobile]=useState('')
const [Address,setAddress]=useState('')
const [Code,setCode]=useState('')
const [City,setCity]=useState('')
  return (
      <View> 
        <View style={[styles.dm]}>
            <View style={{height:22,width:width-30, alignItems:"center",}}>
              <TouchableOpacity style={{ position: 'absolute', left:0}} onPress={() => props.navigation.goBack('account')}><Icon name='arrowleft' size={28} style={{ color: "#000000", }} /></TouchableOpacity>
              <Text style={styles.mn}>Add Address</Text>
            </View>      
        </View>
        <ScrollView keyboardShouldPersistTaps={'always'}showsVerticalScrollIndicator={false} style={{backgroundColor:'#F4F5F9',paddingHorizontal:17}}>
        <View style={[styles.jd, {marginTop:30}]}>
           <Icon2 name='account-circle-outline' color={"#868889"} size={28}/><TextInput value={name} placeholder='Name' onChangeText={setName} style={styles.ip}/>
        </View>
        <View style={[styles.jd, {marginTop:5}]}>
           <Icon3 name='email' color={"#868889"} size={26}/><TextInput value={Email} placeholder='Email' onChangeText={setEmail} style={styles.ip}/>
        </View> 
        <View style={[styles.jd, {marginTop:5}]}>
           <Icon4 name='phone' color={"#868889"}  size={26}/><TextInput value={Mobile} placeholder='Phone number' onChangeText={setMobile} style={styles.ip}/>
        </View>
        <View style={[styles.jd, {marginTop:5}]}>
           <Icon5 name='location-outline'   color={"#5A5A5A"} size={25} /><TextInput value={Address} placeholder='Address' onChangeText={setAddress} style={styles.ip}/>
        </View>
        <View style={[styles.jd, {marginTop:5}]}>
           <Icon2 name='card-text-outline' color={"#868889"} size={27}/><TextInput value={Code} placeholder='Zip code' onChangeText={setCode} style={styles.ip}/>
        </View>
        <View style={[styles.jd, {marginTop:5}]}>
           <Icon4 name='map' color={"#868889"} size={26}/><TextInput value={City} placeholder='City' onChangeText={setCity} style={styles.ip}/>
        </View>  
        <TouchableOpacity style={styles.btn}><Text style={styles.t}>Save  settings</Text></TouchableOpacity>  
        </ScrollView>  
        </View>
  
  )
}

const styles = StyleSheet.create({
    dm:{
        position:"relative",
        top:0,
        backgroundColor:"#FFFFFF",
        justifyContent:'center',
        flexDirection:'row',
        paddingTop:64,
        height:120,
        width:width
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
        paddingLeft:30
    },
    ip:{
        height:60,
        backgroundColor:'#FFFFFF',
        marginLeft:15,
        fontFamily:'Poppins',
        color:'#868889',
        fontSize:17

    },
    t:{fontSize:15,fontFamily:'Poppins',color:"#FFF"},
    btn:{height:60,width:380,backgroundColor:"#53B175",justifyContent:'center',alignItems:"center",borderRadius:3,marginTop:200,}

})