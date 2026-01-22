import { Image, StyleSheet, Text, TouchableOpacity,ScrollView, View,StatusBar} from 'react-native'
import React from 'react'
export default function Second(props:any) {
  return (
    <ScrollView keyboardShouldPersistTaps={"always"} showsVerticalScrollIndicator={false}>
    <View  style={{backgroundColor:'#fff', height:1000}}>
     <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />
     <Image style={styles.img} source={require("../assets/ser.png")}/>
     <View style={styles.cont}>
     <Text style={styles.heading}>Delivering groceries under 15 minutes</Text>
     <Text style={styles.descr}>Explore and order your favourite grocery item</Text>
     </View>
    <TouchableOpacity style={styles.btn} onPress={()=>props.navigation.navigate('Mobile')}><Text style={styles.bt}>Explore</Text></TouchableOpacity>  
    </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  img: {
    marginTop: 80,
    height:350,width:350,
    alignSelf:'center'
  },
  cont:{height:134,width:309,position:'absolute',top:500,alignSelf:'center'},
  heading: {
    fontSize: 25,
    fontWeight: '600',
    color: '#000000',
    fontFamily: 'Poppins',
    height:61,
    width:270,
    left:25,
    lineHeight:29,
    textAlign:'center',
  },
  descr: {
    fontSize: 17,
    fontWeight: '400',
    color: '#000000',
    fontFamily: 'Poppins',
    lineHeight:20.5,
    textAlign:'center',
    height:45,
    width:309,
    top:50
  },
   btn:{
    height:43,
    width:216,
    backgroundColor:'#05BC66',
    justifyContent:'center',
    alignItems:'center',
    alignSelf:'center',    
    top:250,
    borderRadius:10,
  },
  bt:{fontSize:16,color:'#fff',fontFamily:'Poppins',fontWeight:'600'}
}
)