import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign';
const Track = (props:any) => {
    const {id, date, items, price}=props.route.params;
  return (
    <View>
      <View style={styles.dm}>
      <TouchableOpacity style={{position:'absolute', left:15}} onPress={() => props.navigation.goBack()}><Icon name='arrowleft' size={28} style={{ color:"#000000",}} /></TouchableOpacity>
        <Text style={styles.mn}>Track Order</Text>
      </View>
      <View style={[{flexDirection:'row',backgroundColor:'#FFFFFF',width:380,height:108,alignItems:'center',marginTop:18,marginHorizontal:15}]}>
            <Image source={require("../assets2/red.png")} style={styles.img}/>
            <View style={{marginLeft:13}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order {id}</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>{date}</Text>
            <View style={{flexDirection:'row',marginTop:3}}>
               <Text  style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>{items}</Text></Text>
               <Text style={styles.gh}>Items:<Text style={[styles.ig,{fontSize:12}]}>{price}</Text></Text>
            </View>
            </View>
        </View>
      <View  style={{flexDirection:"row",height:553,width:380,backgroundColor:"#FFF",marginTop:20,marginHorizontal:15}}>
      <View>    
        <View style={{borderBottomWidth:1,borderColor:"#000",height:900,width:1, }}></View>     
        <View style={{height:76,width:361,flexDirection:'row',alignItems:'center',marginTop:30,position:'absolute'}}>
        <Image source={require("../assets2/box.png")} style={styles.img}/>
        <View style={{flexDirection:'column',justifyContent:"center",marginLeft:13,marginBottom:10}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order placed</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Dec  21  2023</Text>
         </View>
         <View style={{borderBottomWidth:1,borderColor:"#EBEBEB",height:0,width:280,position:"absolute",right:-18,bottom:0}}></View>
        </View>
        <View style={{height:76,width:361,flexDirection:'row',alignItems:'center',position:'absolute',top:106,marginTop:30}}>
        <Image source={require("../assets2/tea.png")} style={styles.img}/>
        <View style={{flexDirection:'column',justifyContent:"center",marginLeft:13,marginBottom:10}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order Confirmed</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Dec  21  2023</Text>
         </View>
         <View style={{borderBottomWidth:1,borderColor:"#EBEBEB",height:0,width:280,position:"absolute",right:-18,bottom:0}}></View>
        </View>
        <View style={{height:76,width:361,flexDirection:'row',alignItems:'center',position:'absolute',top:212,marginTop:30}}>
        <Image source={require("../assets2/loc.png")} style={styles.img}/>
        <View style={{flexDirection:'column',justifyContent:"center",marginLeft:13,marginBottom:10}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order Shipped</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Dec  21  2023</Text>
         </View>
         <View style={{borderBottomWidth:1,borderColor:"#EBEBEB",height:0,width:280,position:"absolute",right:-18,bottom:0}}></View>
        </View>
        <View style={{height:76,width:361,flexDirection:'row',alignItems:'center',position:'absolute',top:318,marginTop:30}}>
        <Image source={require("../assets2/bus.png")} style={styles.img}/>
        <View style={{flexDirection:'column',justifyContent:"center",marginLeft:13,marginBottom:10}}>
            <Text style={[styles.ig,{fontSize:15}]}>Out for Delivery</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>pending</Text>
         </View>
         <View style={{borderBottomWidth:1,borderColor:"#EBEBEB",height:0,width:280,position:"absolute",right:-18,bottom:0}}></View>
        </View>
        <View style={{height:76,width:361,flexDirection:'row',alignItems:'center',position:'absolute',top:424,marginTop:30}}>
        <Image source={require("../assets2/aero.png")} style={styles.img}/>
        <View style={{flexDirection:'column',justifyContent:"center",marginLeft:13,marginBottom:10}}>
            <Text style={[styles.ig,{fontSize:15}]}>Order Delivered</Text>
            <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Pending</Text>
         </View>
        </View>
        <View style={{ position: 'absolute', top: 106, left: 50, bottom: 30, borderLeftWidth: 1, borderColor: "#EBEBEB" }}></View>
          <View style={{ position: 'absolute', top: 212, left: 50, bottom: 30, borderLeftWidth: 1, borderColor: "#EBEBEB" }}></View>
          <View style={{ position: 'absolute', top: 318, left: 50, bottom: 30, borderLeftWidth: 1, borderColor: "#EBEBEB" }}></View>
          <View style={{ position: 'absolute', top: 424, left: 50, bottom: 30, borderLeftWidth: 1, borderColor: "#EBEBEB" }}></View>
        </View>  
      </View>
    </View>
  )
}

export default Track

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
    kl:{flexDirection:'row',backgroundColor:'#FFFFFF',width:293,height:108,alignItems:'center',},
})
       
        {/* <View style={{backgroundColor:'#FFFFFF',marginTop:18}}>
            <View style={{height:108,justifyContent:'center'}}>
            <Image source={require("../assets2/box.png")} style={styles.img}/>
            </View>
            <View  style={{height:108,justifyContent:'center'}}>
            <Image source={require("../assets2/tea.png")} style={styles.img}/>
            </View>
            <View  style={{height:108,justifyContent:'center'}}>
            <Image source={require("../assets2/loc.png")} style={styles.img}/>
            </View>
            <View  style={{height:108,justifyContent:'center'}}>
            <Image source={require("../assets2/bus.png")} style={styles.img}/>
            </View>
            <View  style={{height:108,justifyContent:'center'}}>
            <Image source={require("../assets2/aero.png")} style={styles.img}/>
            </View>
        </View>
        <View style={{position:"absolute",right:17}}>
        <View style={[styles.kl,{marginTop:18,borderBottomWidth:1,borderColor:"#EBEBEB"}]}>
             <View style={{marginLeft:13}}>
                <Text style={[styles.ig,{fontSize:15}]}>Order placed</Text>
                <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Dec  21  2023</Text>
             </View>
        </View>
        <View style={[styles.kl,{borderBottomWidth:1,borderColor:"#EBEBEB"}]}>
             <View style={{marginLeft:13}}>
                <Text style={[styles.ig,{fontSize:15}]}>Order Confirmed</Text>
                <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Dec  21  2023</Text>
             </View>
        </View>
        <View style={[styles.kl,{borderBottomWidth:1,borderColor:"#EBEBEB"}]}>
             <View style={{marginLeft:13}}>
                <Text style={[styles.ig,{fontSize:15}]}>Order Shipped</Text>
                <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Dec  21  2023</Text>
             </View>
        </View>
        <View style={[styles.kl,{borderBottomWidth:1,borderColor:"#EBEBEB"}]}>
             <View style={{marginLeft:13}}>
                <Text style={[styles.ig,{fontSize:15}]}>Out for Delivery</Text>
                <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>pending</Text>
             </View>
        </View>
        <View style={[styles.kl,{borderBottomWidth:1,borderColor:"#EBEBEB"}]}>
             <View style={{marginLeft:13}}>
                <Text style={[styles.ig,{fontSize:15}]}>Order Delivered</Text>
                <Text style={{fontFamily:'Poppins',fontSize:10,color:'#868889',marginTop:3}}>Pending</Text>
             </View>
        </View>
        </View> */}
