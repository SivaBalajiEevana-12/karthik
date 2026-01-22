import { ScrollView,Image,TouchableOpacity,StyleSheet,Text, View, Modal } from 'react-native'
import Icon from 'react-native-vector-icons/AntDesign';
import Icon2 from 'react-native-vector-icons/FontAwesome'
import React, { useState } from 'react'

const Orders = (props:any) => {
  const [visible1,setVisible1]=useState(false)
  const [visible2,setVisible2]=useState(true)
  const [visible3,setVisible3]=useState(true)
  const [visible4,setVisible4]=useState(false) 
  const Moye2=()=>(
    setVisible2(!visible2)
  )
  const Moye3=()=>(
    setVisible3(!visible3)
  )
  const Moye1=()=>(
    setVisible1(!visible1)
  )
  const Moye4=()=>(
    setVisible4(!visible4)
  )
  
  return (
    <><View>
      <View style={styles.dm}>
      <TouchableOpacity style={{position:'absolute', left:15}} onPress={() => props.navigation.goBack('account')}><Icon name='arrowleft' size={28} style={{ color:"#000000",}} /></TouchableOpacity>
        <Text style={styles.mn}>Notifications</Text>
        <TouchableOpacity style={{position:'absolute',right:15}}></TouchableOpacity>
      </View>
       <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false} style={{paddingHorizontal:20}}>
          <View style={[styles.kl,{marginTop:35}]}>
            <View style={{marginLeft:17}}>
            <Text style={[styles.ig,{fontSize:15}]}>Allow Notifications</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,letterSpacing:1,color:'#868889',marginTop:5,marginRight:100}}>Lorem ipsum dolor sit amet, consetetur sadi
             pscing elitr, sed diam nonumym</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
            </View>
            </View>
            {
             visible1 ?<Icon2  name= "toggle-off" size={25} color={"#868889"} style={{position:'absolute',right:27}} onPress={Moye1}/> 
             :<Icon2  name= "toggle-on" size={25} color={"#28B446"} style={{position:'absolute',right:27}} onPress={Moye1}/> 
            }
        </View>
        <View style={[styles.kl,{marginTop:12}]}>
            <View style={{marginLeft:17}}>
            <Text style={[styles.ig,{fontSize:15}]}>Email Notifications</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,letterSpacing:1,color:'#868889',marginTop:5,marginRight:100}}>Lorem ipsum dolor sit amet, consetetur sadi
             pscing elitr, sed diam nonumym</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
            </View>
            </View>
            {
             visible2 ?<Icon2  name= "toggle-off" size={25} color={"#868889"} style={{position:'absolute',right:27}} onPress={Moye2}/> 
             :<Icon2  name= "toggle-on" size={25} color={"#28B446"} style={{position:'absolute',right:27}} onPress={Moye2}/> 
            }
        </View>
          <View style={[styles.kl,{marginTop:12}]}>
            <View style={{marginLeft:17}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order Notifications</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,letterSpacing:1,color:'#868889',marginTop:5,marginRight:100}}>Lorem ipsum dolor sit amet, consetetur sadi
             pscing elitr, sed diam nonumym</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
            </View>
            </View>
            {
             visible3 ?<Icon2  name= "toggle-off" size={25} color={"#868889"} style={{position:'absolute',right:27}} onPress={Moye3}/> 
             :<Icon2  name= "toggle-on" size={25} color={"#28B446"} style={{position:'absolute',right:27}} onPress={Moye3}/> 
            }
        </View>
        <View style={[styles.kl,{marginTop:12}]}>
            <View style={{marginLeft:17}}>
            <Text style={[styles.ig,{fontSize:15}]}>General Notifications</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,letterSpacing:1,color:'#868889',marginTop:5,marginRight:100}}>Lorem ipsum dolor sit amet, consetetur sadi
             pscing elitr, sed diam nonumym</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
            </View>
            </View>
            {
             visible4 ?<Icon2  name= "toggle-off" size={25} color={"#868889"} style={{position:'absolute',right:27}} onPress={Moye4}/> 
             :<Icon2  name= "toggle-on" size={25} color={"#28B446"} style={{position:'absolute',right:27}} onPress={Moye4}/> 
            }
        </View>
        <TouchableOpacity style={[styles.lk]}>
          <Text style={{color:"#FFFFFF",fontSize:18,fontFamily:"bold"}}>Save Settings</Text>
        </TouchableOpacity>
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
    ig:{fontWeight:'bold',fontFamily:'Poppins',color:'#000000',marginBottom:10},
    gh:{fontFamily:'Poppins',fontSize:10,color:'#000000',marginRight:15},
    kl:{flexDirection:'row',backgroundColor:'#FFFFFF',width:380,height:105,alignItems:'center'},
    lk:{backgroundColor:"#53B175",borderRadius:6,width:360,marginVertical:200,height:60,justifyContent:"center",alignItems:"center",alignSelf:'center'}
})