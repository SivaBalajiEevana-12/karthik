import { ScrollView,Image,TouchableOpacity,StyleSheet,Text, View, Modal } from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons'
import React, { useState } from 'react'

const Orders = (props:any) => {
  const [visible2,setVisible2]=useState(true)
  const [visible3,setVisible3]=useState(true)
  const Moye2=()=>(
    setVisible2(!visible2)
  )
  const Moye3=()=>(
    setVisible3(!visible3)
  )
  
  return (
    <><View>
      <View style={styles.dm}>
      <TouchableOpacity style={{position:'absolute', left:15}} onPress={() => props.navigation.goBack('account')}><Icon name='arrowleft' size={28} style={{ color:"#000000",}} /></TouchableOpacity>
        <Text style={styles.mn}>My Order</Text>
        <TouchableOpacity style={{position:'absolute',right:15}}><Image source={require("../assets2/eq.png")} style={{height:23,width:23}}/></TouchableOpacity>
      </View>
       <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false} style={{paddingHorizontal:20}}>
        <TouchableOpacity
        onPress={() => props.navigation.navigate('t',{id:'#90897',date:"Placed  on  Dec  19  2023",items:10,price:"RS.16.90"})}
        >
          <View style={[styles.kl,{marginTop:18}]}>
            <Image source={require("../assets2/box.png")} style={styles.img}/>
            <View style={{marginLeft:13}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order #90897</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Placed  on  Dec  19  2023</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
               <Text  style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>10</Text></Text>
               <Text style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>RS.16.90</Text></Text>
            </View>
            </View>
            <Icon2 name={ visible2 ? "arrow-down-drop-circle-outline" : "arrow-up-drop-circle-outline"} size={22} color={"#28B446"} style={{position:'absolute',right:15}} /> 
        </View>
        </TouchableOpacity>
        <TouchableOpacity
        onPress={() => props.navigation.navigate('t',{id:"#90897",date:"Placed  on  Dec  19  2023",items:10,price:"RS.16.90"})}
        >
        <View style={[styles.kl,{marginTop:10}]}>
            <Image source={require("../assets2/box.png")} style={styles.img}/>
            <View style={{marginLeft:13}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order #90897</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Placed  on  Dec  19  2023</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
               <Text  style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>10</Text></Text>
               <Text style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>RS.16.90</Text></Text>
            </View>
            </View>
            <Icon2 name={ visible3 ? "arrow-down-drop-circle-outline" : "arrow-up-drop-circle-outline"} size={22} color={"#28B446"} style={{position:'absolute',right:15}}/> 
        </View>
        </TouchableOpacity>
        <TouchableOpacity
        onPress={() => props.navigation.navigate('t',{id:"#90897",date:"Placed  on  Aug  19  2023",items:10,price:"RS.16.90"})}
        >
        <View style={[styles.kl,{marginTop:10}]}>
            <Image source={require("../assets2/box.png")} style={styles.img}/>
            <View style={{marginLeft:13}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order #90897</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Placed  on  Aug  19  2023</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
               <Text  style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>10</Text></Text>
               <Text style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>RS.16.90</Text></Text>
            </View>
            </View>
            <Icon2 name={ visible2 ? "arrow-down-drop-circle-outline" : "arrow-up-drop-circle-outline"} size={22} color={"#28B446"} style={{position:'absolute',right:15}} onPress={Moye2}/> 
        </View>
        </TouchableOpacity>
        {visible2 ? null : (<View style={{backgroundColor:"#ffffff",height:40,borderTopWidth:1,borderColor:"#F5F5F5"}}><Text style={{position:"absolute",left:20}}>Order  Delivered</Text><Text style={{position:"absolute",right:20}}>Aug  20  2023</Text></View>) }
        <TouchableOpacity
        onPress={() => props.navigation.navigate('t',{id:"#90897",date:"Placed  on  Aug  19  2023",items:10,price:"RS.16.90"})}
        >
        <View style={[styles.kl,{marginTop:10}]}>
            <Image source={require("../assets2/box.png")} style={styles.img}/>
            <View style={{marginLeft:13}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order #90897</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Placed  on  Aug  19  2023</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
               <Text  style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>10</Text></Text>
               <Text style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>RS.16.90</Text></Text>
            </View>
            </View>
            <Icon2 name={ visible3 ? "arrow-down-drop-circle-outline" : "arrow-up-drop-circle-outline"} size={22} color={"#28B446"} style={{position:'absolute',right:15}} onPress={Moye3}/> 
        </View>
        </TouchableOpacity>
        {visible3 ? null : (<View style={{backgroundColor:"#ffffff",height:40,borderTopWidth:1,borderColor:"#F5F5F5"}}><Text style={{position:"absolute",left:20}}>Order  Delivered</Text><Text style={{position:"absolute",right:20}}>Aug  20  2023</Text></View>) }
      </ScrollView>
    </View>
   </> 
  )
}

export default Orders

const styles = StyleSheet.create({
    dm:{
        height:100,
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
        fontSize:18,
        color:"#000000",
        fontWeight:'600',
    },
    img:{
      height:66,width:66,marginLeft:20
    },
    ig:{fontWeight:'bold',fontFamily:'Poppins',color:'#000000'},
    gh:{fontFamily:'Poppins',fontSize:10,color:'#000000',marginRight:15},
    kl:{flexDirection:'row',backgroundColor:'#FFFFFF',width:380,height:108,alignItems:'center'},
})