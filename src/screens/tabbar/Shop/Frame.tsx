import { Image, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import  Icon3  from 'react-native-vector-icons/Entypo';
import {APP_API} from '@env'

const Frame = ({item,props}:any) => {
  const op=item.isActive?0.5:100
  const dir=item.name.length>15?'row':'column'
  const di=item.name.length>15?15:null
  const di2=item.name.length>15?-25:null
  return (
    <TouchableOpacity style={{width:110}} onPress={()=>item.isActive?null:props.navigation.navigate('d',{item:item})}> 
      <View style={styles.mg}>
          {item.isActive?<View style={styles.bs}><Text style={styles.bs2}>Back soon</Text></View>:null}
          <Image source={{uri:APP_API+'/image/'+item.imgUrl}} style={{opacity:op,height:60,width:102}}/> 
          <View style={styles.ad}><Icon3 name='plus' size={15} color={item.isActive?'#F38FBA':"#34A853"}/></View>
      </View>
      <View style={{height:56,width:110,}}>
          <View style={{height:34,width:"auto",flexDirection:dir}}>
            <Text style={styles.am}>{item.name}</Text>
            <Text style={[styles.am,{top:di,left:di2}]}>{item.quantity}</Text>
          </View>
          <View style={styles.tx}>
            <Text style={styles.pr}>RS.{(item.price).toPrecision(4)}</Text>
            <Text style={styles.mp}>RS.{(item.mrp).toPrecision(4)}</Text>
          </View>
      </View>
    </TouchableOpacity>
  )
}

export default Frame

const styles = StyleSheet.create({
    ad:{height:26,width:26,borderRadius:2.6,position:'absolute',right:3,bottom:3,backgroundColor:"#FFFFFF",alignItems:'center',justifyContent:'center'},
    am:{fontFamily:'Inter',fontSize:13,fontWeight:'700',color:'#323B48',textTransform:'capitalize'},
    mp:{fontFamily:'Inter',fontSize:11,fontWeight:'600',color:'#323B48',textDecorationLine: 'line-through',textDecorationStyle: 'solid',},
    pr:{fontFamily:'Inter',fontSize:11,fontWeight:'700',color:'#34A853'},
    tx:{flexDirection:'row',width:105,height:18,alignItems:'center',justifyContent:'space-between'},
    mg:{height:110,width:110,backgroundColor:"#F3F5F7",alignItems:'center',justifyContent:'center'},
    bs:{height:22,width:110,backgroundColor:'#E7E7E7',alignItems:'center',justifyContent:'center',position:'absolute',top:0},
    bs2:{fontFamily:'Inter',fontSize:12,fontWeight:'600',color:'#323B48'}

})