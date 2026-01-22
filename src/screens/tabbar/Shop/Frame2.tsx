import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import  Icon  from 'react-native-vector-icons/MaterialIcons'
import { Picker } from '@react-native-picker/picker'
import {APP_API} from '@env'

const{width,height}=Dimensions.get('screen')
const Frame2 = ({item,props}:any) => {
    const op=item.isActive?0.5:100
    const dir=item.brand.length>10?'column':'row'
    const wi=item.brand.length>10||item.name.length>10?170:144
    const handlePress = () => {
        item.isActive?null:props.navigation.navigate('d',{item:item})
      };
    const [selectedLanguage,setSelectedLanguage]=useState('');
    const [dis,setDis]=useState(10)
    useEffect(()=>
    (
       setDis(((item.mrp-item.price)/item.mrp)*100)
    ),[])
  return (
    <TouchableOpacity style={styles.cont} onPress={handlePress}>
       <View style={{flexDirection:'row',alignItems:'center',width:width-60}}>
        <View style={{width:130,height:144,backgroundColor:'#FFFFFF',borderRadius:15,alignItems:'center',justifyContent:'center'}}>
            <Image source={{uri:APP_API+'/image/'+item.imgUrl}} style={[styles.img,{opacity:op}]}/>
            <View style={styles.dis}><Text style={styles.dist}>-{(dis).toFixed()}%</Text></View>
        </View>
        <View style={{width:140,height:wi,justifyContent:'space-between',left:20}}>
            <View style={{flexDirection:dir,width:"auto",height:'auto',}}>
                <Text style={styles.tom}>{item.name}</Text>
                <Text style={styles.size}>({item.brand})</Text>
            </View>
            <View style={{width:77,flexDirection:'row',justifyContent:'space-between'}}>
                <View style={{width:30,flexDirection:'row',justifyContent:'space-between'}}>
                    <Icon name="currency-rupee" size={20} color={"#000000"}/>
                   <Text style={styles.pr}>{item.price}</Text>
                </View>
                <View style={{width:30,flexDirection:'row',justifyContent:'space-between'}}>
                   <Icon name="currency-rupee" size={19}/>
                   <Text style={styles.mp}>{item.mrp}</Text>
                </View>
            </View>
            <View style={styles.pickerContainer}>
                <Picker 
                style={{height:34,width:140}}
                selectedValue={selectedLanguage}
                onValueChange={(item)=>(setSelectedLanguage(item))} 
                dropdownIconColor={'#000000'}
                itemStyle={styles.sk}
                >   
                    <Picker.Item label="0.5  KG" value="0.5  KG"  style={styles.sk}/>
                    <Picker.Item label="0.75  KG" value="0.75  KG"  style={styles.sk}/>
                    <Picker.Item label="1  KG" value="1  KG"  style={styles.sk}/>
                    <Picker.Item label="3  KG" value="3  KG"   style={styles.sk}/>
                    <Picker.Item label="5  KG" value="5  KG"   style={styles.sk}/>
                </Picker>
            </View>
            <TouchableOpacity style={styles.btn}><Text style={styles.bt}>ADD</Text></TouchableOpacity>
        </View>    
       </View>
    </TouchableOpacity>
  )
}

export default Frame2

const styles = StyleSheet.create({
    cont:{
        width:width-40,
        height:208,
        backgroundColor:'#F5F9FF',
        justifyContent:'center',
        alignItems:'center',
        marginTop:15,
        marginBottom:5
    },
    img:{
        width:130,
        height:90,
        alignSelf:'center'
    },
    dis:{height:19,width:42,borderRadius:4,backgroundColor:'#E81F2B',position:'absolute',left:10,alignItems:'center',justifyContent:'center',top:10,},
    dist:{color:"#FFFFFF",fontSize:14,fontFamily:"Inter",fontWeight:'600'},
    tom:{
        fontFamily:'Poppins',
        fontSize:15,
        fontWeight:'700',
        color:'#000000',
        lineHeight:23,
        textTransform:'uppercase'
    },
    size:{
        fontFamily:'Inter',
        fontSize:14,
        fontWeight:'900',
        color:'#000000',
        lineHeight:23,
        textTransform:'capitalize',
        left:5
    },
    pr:{
        fontFamily:'Inter',
        fontSize:16,
        fontWeight:'700',
        color:'#000000',
        lineHeight:20,
    },
    mp:{
        fontFamily:'Inter',
        fontSize:15,
        fontWeight:'700',
        color:'#696969',
        lineHeight:20, 
        textDecorationLine:'line-through',
        textDecorationColor:"#000000",
    },
    sk:{
        fontFamily:"Inter",
        fontSize:14,
        fontWeight:'bold',
        lineHeight:17,
        color:'#000000',
        width:90,
        textTransform:'uppercase'
      },
      pickerContainer:{
        width:140,
        height:34,
        backgroundColor:'#FFFFFF',
        justifyContent:'center',
        borderRadius:8,
      },
      btn:{
        height:34,
        width:100,
        borderRadius:8,
        backgroundColor:'#53B175',
        alignSelf:'flex-start',
        justifyContent:'center'
      },
      bt:{
        fontFamily:'Inter',
        fontSize:14,
        fontWeight:'700',
        color:'#FFFFFF',
        textAlign:'center'
      }
})