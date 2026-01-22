import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import  Icon3  from 'react-native-vector-icons/Entypo';


const Frame3 = ({item}:any) => {
  return (
    <View style={{width:129}} > 
    <View style={styles.mg}>
        <Image source={item.img} /> 
        <View style={styles.ad}><Icon3 name='plus' size={15} color={"#34A853"}/></View>
    </View>
    <View style={{height:36,width:129,}}>
        <Text style={styles.tx}>{item.name}</Text>
    </View>
    </View>
  )
}

export default Frame3

const styles = StyleSheet.create({
    ad:{height:26,width:26,borderRadius:2.6,position:'absolute',right:5,bottom:5,backgroundColor:"#FFFFFF",alignItems:'center',justifyContent:'center'},
    tx:{width:129,fontFamily:'Inter',fontSize:15,fontWeight:'500',lineHeight:18,color:'#000000'},
    mg:{height:128,width:129,backgroundColor:"#F3F5F7",alignItems:'center',justifyContent:'center',borderRadius:7},
})