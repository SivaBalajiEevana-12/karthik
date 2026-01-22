import { ActivityIndicator, Dimensions, Image, Modal, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'
import Frame from './Frame';
import Frame2 from './Frame2';
import axios from 'axios';
import { TouchableWithoutFeedback } from 'react-native';
import {APP_API} from '@env'

const Slide= createMaterialTopTabNavigator();       
const {width,height}=Dimensions.get('screen')                                   
function Tomato(props:any)    
{
const [verify,setVerify]=useState(false) 
  const[data,setData]=useState([])
  const[data1,setData1]=useState([])
  const [loading, setLoading] = useState(true);
  const [number_of_products, setNumber_of_products] = useState(0);
  const [visable,setVisable]=useState(false)
  const [ver,setVer]=useState(false);
  const [ver2,setVer2]=useState(false);
  const [ver3,setVer3]=useState(false);
  const [ver4,setVer4]=useState(false);
  const [ver5,setVer5]=useState(true);
  useEffect(() => {
    axios
      .get(APP_API+"/products")
      .then((res) => {
        setData(res.data);
        setData1(res.data);
        setLoading(false);
        setNumber_of_products(res.data.length);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);
  function tog() {
    setVerify(!verify);
  }
   if(loading)
      { return(
        <SafeAreaView style={{flex:1,
          backgroundColor:'#FFF',
          alignItems:'center',
          justifyContent:'center',}}>
              <ActivityIndicator size={'large'} color={'#05BC66'} style={{height:50,marginTop:30}}/>
        </SafeAreaView>
      )}
      function fill()
      {
        if(ver)
        {
          setData([...data1].reverse());
        }
        else if(ver2)
        {
          const sortedData = data.slice().sort((a:any, b:any) => a.price - b.price);
          setData(sortedData)
        }
        else if(ver3)
        {
          const sortedData = data.slice().sort((a:any, b:any) => b.price - a.price);
          setData(sortedData)
        }
        else if(ver4)
        {
          const sortedData = data.slice().sort((a:any, b:any) => a.name.localeCompare(b.name));
          setData(sortedData)
        } 
        else if(ver5)
          {
            setData([...data1]);
          }  
          setVisable(false) 
      }
      const handleSortChange = (sortCriteria:any) => {
        setVer(sortCriteria === 'ver');
        setVer2(sortCriteria === 'ver2');
        setVer3(sortCriteria === 'ver3');
        setVer4(sortCriteria === 'ver4');
        setVer5(sortCriteria === 'ver5');
      }      
const wi=(110*data.length)+40
const trans='rgba(0,0,0,0.5)'
  return(
    <View style={styles.cont}>
    {verify?
    <ScrollView showsVerticalScrollIndicator={false} > 
        <View style={styles.head}>
           <Text style={styles.item}>{number_of_products} ITEMS</Text>
           <View style={styles.cont2}>
              <TouchableOpacity style={[styles.ad,{backgroundColor:'#DBEFE3'}]} onPress={()=>setVisable(true)}><Icon name='filter-sharp' size={22} color={'#000000'}/></TouchableOpacity>
              <TouchableOpacity style={[styles.ad,{backgroundColor:'#34A853'}]}><Image source={require('../assets2/Fill.png')}/></TouchableOpacity>
            </View>
         </View>
         {data.map((item, index) => (<Frame2 key={index} item={item} props={props}/>))}
       <Text style={[styles.more,{fontSize:16,marginBottom:10,}]} onPress={tog} >See less</Text>
    </ScrollView>:
    <View style={{height:height}}>
        <View style={styles.head}>
          <Text style={styles.item}>{number_of_products} ITEMS</Text>
          <View style={styles.cont2}>
            <TouchableOpacity style={[styles.ad,{backgroundColor:'#DBEFE3'}]}  onPress={()=>setVisable(true)}><Icon name='filter-sharp' size={22} color={'#000000'}/></TouchableOpacity>
            <TouchableOpacity style={[styles.ad,{backgroundColor:'#34A853'}]}><Image source={require('../assets2/Fill.png')}/></TouchableOpacity>
          </View>
        </View>
        <View  style={{flexDirection:'row',justifyContent:'space-between',marginTop:15,width:wi}}>
          {data.map((item, index) => (<Frame key={index} item={item} props={props}/>))}
        </View>
        <Text style={[styles.more,{top:25}]} onPress={tog} >See more</Text>
    </View>}
    <Modal visible={visable} animationType='slide' transparent={true} onRequestClose={()=>setVisable(false)}>
        <View style={{flex:1,backgroundColor:trans,justifyContent:'flex-end',alignItems:'center'}}> 
            <View>{/*start*/}
                <TouchableWithoutFeedback style={{height:height-310,width:width}} onPress={()=>setVisable(false)}>
                  <View style={{height:height-310,width:width}}></View>
                </TouchableWithoutFeedback>
                <View style={styles.m2} >
                    <View style={{width:width-25,flexDirection:'row',justifyContent:'flex-end'}}>
                        <Text  style={styles.note}>Select items based on your choice</Text>
                        <TouchableOpacity onPress={fill}style={styles.filt}><Text style={styles.ab}>Filter</Text></TouchableOpacity>
                        <Icon name='close-outline' size={25} color={"#000000"} onPress={()=>setVisable(false)}/>
                    </View>
                    <View style={styles.se}>
                          <View style={styles.cd}>
                              <Text style={[styles.fill,{color:ver?'#45BC1B':'#000000'}]}>Popularity</Text>
                              <Icon name={ver?"radio-button-on":"radio-button-off"} onPress={()=> handleSortChange('ver')} size={21} color={ver?"#45BC1B":"black"}/>
                          </View>
                          <View style={styles.cd}>
                              <Text style={[styles.fill,{color:ver2?'#45BC1B':'#000000'}]}>Price - Low to High</Text>
                              <Icon name={ver2?"radio-button-on":"radio-button-off"} onPress={()=> handleSortChange('ver2')} size={21} color={ver2?"#45BC1B":"black"}/>
                          </View>
                          <View style={styles.cd}>
                              <Text style={[styles.fill,{color:ver3?'#45BC1B':'#000000'}]}>Price - High to Low</Text>
                              <Icon name={ver3?"radio-button-on":"radio-button-off"} onPress={()=> handleSortChange('ver3')} size={21} color={ver3?"#45BC1B":"black"}/>
                          </View>
                          <View style={styles.cd}>
                              <Text style={[styles.fill,{color:ver4?'#45BC1B':'#000000'}]}>Alphabetical</Text>
                              <Icon name={ver4?"radio-button-on":"radio-button-off"} onPress={()=> handleSortChange('ver4')} size={21} color={ver4?"#45BC1B":"black"}/>
                          </View>
                          <View style={styles.cd}>
                              <Text style={[styles.fill,{color:ver5?'#45BC1B':'#000000'}]}>Off - High to Low</Text>
                              <Icon name={ver5?"radio-button-on":"radio-button-off"} onPress={()=> handleSortChange('ver5')} size={21} color={ver5?"#45BC1B":"black"}/>
                          </View>
                    </View>
                </View>
          </View>{/* end */}
        </View>    
    </Modal>
  </View> 
  )     
}
const Vege = (props:any) => {
  return (
    <>
         <Slide.Navigator
         screenOptions={{
          tabBarActiveTintColor: "#34A853",
          tabBarInactiveTintColor: '#4A5568',
          tabBarScrollEnabled:true,
          tabBarGap:2,
          tabBarStyle: {height:45,},
          tabBarIndicatorStyle: { height: 2, width: 63, backgroundColor: '#34A853' },
          tabBarItemStyle: {height:33,width:63,paddingVertical:12},
          tabBarLabelStyle: {
            fontSize: 13,
            fontFamily: 'Inter',
            fontWeight: '600',
            width: 63,
            textTransform: 'capitalize',
         
          }

         }}
         >
          <Slide.Screen name='t'component={Tomato} options={{tabBarLabel:'Tomatoes'}}/>
          <Slide.Screen name='m'component={Tomato} options={{tabBarLabel:'Mushrooms'}}/>
          <Slide.Screen name='p'component={Tomato} options={{tabBarLabel:'Pumpkin'}}/>
          <Slide.Screen name='cu'component={Tomato} options={{tabBarLabel:'Cucumbers'}}/>
          <Slide.Screen name='co'component={Tomato} options={{tabBarLabel:'Corn'}}/>
          <Slide.Screen name='gb'component={Tomato} options={{tabBarLabel:'Green Bean'}}/>
          <Slide.Screen name='be'component={Tomato} options={{tabBarLabel:'Beetroot'}}/>
          <Slide.Screen name='ca'component={Tomato} options={{tabBarLabel:'Carrots'}}/>
          <Slide.Screen name='sp'component={Tomato} options={{tabBarLabel:'Spinach'}}/>
          <Slide.Screen name='pe'component={Tomato} options={{tabBarLabel:'Pepper'}}/>
          <Slide.Screen name='po'component={Tomato} options={{tabBarLabel:'Potato'}}/>
         </Slide.Navigator> 
        
    </>
  )
}
 
export default Vege

const styles = StyleSheet.create({
  ad:{height:46,width:46,borderRadius:23,alignItems:'center',justifyContent:'center',},
  item:{fontFamily:'Poppins',fontSize:16,fontWeight:'700',lineHeight:21,textAlign:'left',color:'#000000'},
  head:{flexDirection:'row',width:width-40,justifyContent:'space-between',alignItems:'center',marginTop:20},
  more:{fontFamily:'Inter',fontWeight:'700',fontSize:14,textAlign:'center',color:'#000000'},
  cont:{backgroundColor:'#FFFFFF',flex:1,paddingHorizontal:20,},
  cont2:{flexDirection:'row',justifyContent:'space-between',width:100},
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
  fill:{
    fontFamily:"Roboto",
    fontSize:17,
    fontWeight:"700",
    lineHeight:19.92,
  },
  m2:{width:width,height:360,justifyContent:'center',alignItems:'center',backgroundColor:'#FFF',borderTopRightRadius:20,borderTopLeftRadius:20},
  se:{width:344,height:255,justifyContent:'space-between',alignItems:'center',top:20},
  note:{fontFamily:'Poppins',fontSize:17,fontWeight:'700',color:'#000000',left:-30},
  filt:{height:30,width:70,left:-15,alignItems:'center',justifyContent:'center',backgroundColor:'#10A881',borderRadius:5},
  ab:{fontFamily:'Roboto',fontSize:15,fontWeight:'600',color:'#FFFFFF'},
  cd:{flexDirection:'row',width:344,justifyContent:'space-between'},

})