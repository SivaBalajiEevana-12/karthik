import { Animated, BackHandler, FlatList, Image, ScrollView, StyleSheet, Text, TextInput,RefreshControl, View, Modal, } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions } from 'react-native';
import  Icon   from 'react-native-vector-icons/Feather';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon2 from 'react-native-vector-icons/SimpleLineIcons'
import Icon4 from 'react-native-vector-icons/EvilIcons'
import Icon5 from 'react-native-vector-icons/MaterialIcons'
import Paginator from './Shop/Paginator';
import Carousel from 'react-native-snap-carousel'
import { TouchableOpacity } from 'react-native';
import  Icon3  from 'react-native-vector-icons/Entypo';
import { TouchableWithoutFeedback } from 'react-native';
import axios from 'axios';
import {APP_API} from '@env'
const { width, height } = Dimensions.get('screen');
const ellipseSize = Math.min(width, height) * 1.5;  

const Shop = (props:any) => {
  // const {Visable} = props.route.params;
  const api=()=>{
    axios.get(APP_API+"/Category").then((res)=>{
      setCatData(res.data)
      console.log('ok')
      setLoading(false);
    }).catch((error)=>{ 
      console.error("API Error:", error);
      setLoading(false);
    })
  }
  const api2=()=>{
    axios.get(APP_API+"/Category").then((res)=>{
      setCatData(res.data)
      console.log('ok')
      setLoading(false);
      setRefresh(false)
       setActive(true)
        setTimeout(()=>{
          setActive(false)
        },500)
    }).catch((error)=>{ 
      console.error("API Error:", error);
      setLoading(false);
    })
  }
  useEffect(()=>{
    api()
    // setTimeout(()=>{
    // setVisable(Visable)
    // },500)
  },[])
  useEffect(() => {
    const back = () => {
      BackHandler.exitApp();
      return true;
    };
    const backhandler = BackHandler.addEventListener("hardwareBackPress", back);

    return () => {
      backhandler.remove();
    };
  }, []);
  interface data {
    id:String,
    discount:String,
    type:String,
    img:any
  }
  //data used as special discount 
  
   const initialData:data[] = [
    {
      id: '1',
      discount: '30%',
      type: 'All Vegetables & Fruits',
      img: require('./assets2/vegetables.png'),
    },
    {
      id: '2',
      discount: '25%',
      type: 'Groceries',
      img: require('./assets2/gro.png'),
    },
    {
      id: '3',
      discount: '75%',
      type: 'Tomato',
      img: require('./assets2/tomato.png'),
    },
    {
      id: '4',
      discount: '50%',
      type: 'Root Vegetables',
      img: require('./assets2/root.png'),
    },
  ];
  const deals=[
    {
      id:1,
      img1:require('./assets2/dish.png'),
    },
    {
      id:2,
      img1:require('./assets2/tomatoes.png')
    },
    {
      id:3,
      img1:require('./assets2/carrot.png'),
    },
  ]
  const data2 = [
    {
      id: '1',
      discount: '-15%',
      name: 'Broccoli Lorem Ipsum text here',
      dprice:'50.00',
      aprice:'66.00',
      img: require('./assets2/broc.png'),
    },
    {
      id: '2',
      discount: '-15%',
      name: 'Carrot Lorem Ipsum text here',
      dprice:'50.00',
      aprice:'66.00',
      img: require('./assets2/carr.png'),
    },
    {
      id: '3',
      discount: '-15%',
      name: 'Brinjal Lorem Ipsum text here',
      dprice:'50.00',
      aprice:'66.00',
      img: require('./assets2/brinj.png'),
    },
    {
      id: '4',
      discount: '-15%',
      name: 'Capsicum Lorem Ipsum text here',
      dprice:'50.00',
      aprice:'66.00',
      img: require('./assets2/capsi.png'),
    },
  ];
  const data3 = [
    {
      id: '1',
      discount: '-10%',
      name: 'Fritz-Kola 0,25 L Lorem Ipsum',
      price:'1,45 € / L',
      img: require('./assets2/kola.png'),
    },
    {
      id: '2',
      discount: '-25%',
      name: 'Coca-Cola 0,30 L Lorem Ipsum',
      price:'1,25 € / L',
      img: require('./assets2/coco.png'),
    },
    {
      id: '3',
      discount: '-15%',
      name: 'Fanta 0,30 L Lorem Ipsum',
      price:'1,25 € / L',
      img: require('./assets2/fanta.png'),
    },
    {
      id: '4',
      discount: '-10%',
      name: 'Pepsi 1L Lorem Ipsum text',
      price:'1,60 € / L',
      img: require('./assets2/pep.png'),
    },
  ];
  //state variables
  const [searchText, setSearchText] = useState('');
  const [data, setData] = useState(initialData);
  const scrollx=useRef(new Animated.Value(0)).current
  const [loading, setLoading] = useState(true);
  const [DealData, setDealData] = useState(deals);
  const [Data2, setData2] = useState(data2);
  const [Data3, setData3] = useState(data3);
  const[refresh,setRefresh]=useState(false)
  const[active,setActive]=useState(false)
  const[visable,setVisable]=useState(true)
  const [catData, setCatData] = useState([
    {
      id:"1",
      img:require('./assets2/vege.png'),
      code:"veg",
      name:'Vegetables',
    },
    {
      id:'2',
      img:require('./assets2/fruits.png'),
      code:"fruits",
      name:'Fruits',
    },
    {
      id:'3',
      img:require('./assets2/meat.png'),
      code:"meat",
      name:'Meat & Eggs',
    },
    {
      id:'4',
      img:require('./assets2/milk.png'),
      code:"drinks",
      name:'Drinks',
    },
    {
      id:'5',
      img:require('./assets2/bakery.png'),
      code:"bakery",
      name:'Bakery',
    }
  ]);
  //renders
  const renderItem = ({ item }:any) => (
    <View style={styles.box}>
      <View style={{ justifyContent: 'center', marginLeft: 20,marginTop:10,flexDirection:'column' }}>
        <View style={{ marginTop:-15}}>
        <Text style={{ fontSize: 20, fontWeight: '400', fontFamily: 'Inter', color: '#FFFFFF' }}>Discount</Text>
        <Text style={{ fontFamily: 'Inter', fontSize: 43, color: '#FFE072', marginTop: -10, }}>{item.discount}</Text>
        <Text style={{ fontFamily: 'Inter', fontSize: 14, color: '#FFFFFF', marginTop: -10  }}>{item.type}</Text>
        </View>
        <TouchableOpacity style={{ backgroundColor:'#FFE082',height:19.85,width:87.05,borderRadius:210,alignItems:'center',justifyContent:'center',marginTop:15 }}><Text style={{ fontFamily: 'Inter', fontSize: 12, color: '#333333' }}>See Details</Text></TouchableOpacity>
      </View>
      <View style={{ position: 'absolute', backgroundColor: 'yellow', width: 200, height: 165, borderRadius: 200, top: 0,right:-45,}} />
      <Image style={styles.img} source={item.img} />
    </View>
  );
  const renderItem2 = ({ item }: any) => (
    <TouchableWithoutFeedback onPress={() => (props.navigation.navigate("m", { name:item.code }))}>
      <View style={{ height: 85, width: 89, justifyContent: 'center', alignItems: 'center' }}>
        <View style={styles.img2}>
        <Image source={{uri:APP_API+"/image/"+item.imgUrl}} style={{width:45,height:35}}/> 
        </View>
        <Text style={styles.ce1}>{item.name}</Text>
      </View>
    </TouchableWithoutFeedback>
  );
  const renderItem3 = ({ item }:any) => (
    <View style={styles.box}>
      <View style={{ justifyContent: 'center', marginLeft: 20,marginTop:10,flexDirection:'column' }}>
        <View style={{ marginTop:-15}}>
        </View>
        <TouchableOpacity style={{ backgroundColor:'#FFE082',height:19.85,width:87.05,marginTop:95,borderRadius:10 }}></TouchableOpacity>
      </View>
      <View style={{ position: 'absolute', backgroundColor: 'yellow', width: 200, height: 165, borderRadius: 200, top: 0,right:-45,}} />
    </View>
  );
  const renderItem4 = () => (
    <TouchableWithoutFeedback>
      <View style={{ height: 85, width: 89, justifyContent: 'center', alignItems: 'center' }}>
        <View style={styles.img2}>
        </View>
        <View style={{height:13,width:54,backgroundColor:'#F2F2F2',marginTop:10,borderRadius:5}}></View>
      </View>
    </TouchableWithoutFeedback>
  );

const handleSearch = (text: React.SetStateAction<string>) => {
  setSearchText(text);
};
const pull=()=>
{
  setRefresh(true)
  console.log('1')
  setTimeout(()=>{
    api2()
  },2000)
}
  return (
    <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps={'always'} style={{ flex: 1,backgroundColor:'#D6EEDD' }}
    refreshControl={<RefreshControl refreshing={refresh} colors={["#05BC66"]} onRefresh={pull}/> }>
           {refresh?
           <View style={styles.ab}>
              <View style={[{backgroundColor: '#05BC66', width: ellipseSize, height: ellipseSize, borderRadius: ellipseSize / 2.5, position: 'absolute', top: -ellipseSize / 1.8 }]} />
                <View style={{ position:'absolute', top:50,left:20, flexDirection:'row',}}>
                        <View style={styles.searchBar}>
                          <Icon name='search' size={23} color={'gray'} style={{marginTop:6}} />
                          <TextInput
                           style={{height:40,width:241,marginLeft:3}}
                           value={searchText}
                           onChangeText={handleSearch}
                          />
                        </View >
                        <View style={{flexDirection:"row",marginLeft:15,marginTop:10}}>
                           <Icon1 name="email-outline" size={30} color={'white'} style={{marginRight:15,marginTop:-3}}/>
                           <Icon2 name='bell' size={25}  color={'white'}/>
                           </View>
                </View>
                <View style={{position:'absolute',top:110,flexDirection:'row',width:width}}>
                  <View style={{flexDirection:'row',height:21,width:66,position:'absolute',left:20}}>
                     <Icon4 name='location'   color={"#FFFFFF"} size={22} />
                     <Text style={{fontFamily:'Roboto',fontSize:15,color:'#FFFFFF',height:19,width:66}}></Text>
                  </View>
                  <View style={{flexDirection:'row',height:21,width:284,position:'absolute',right:20}}>
                    <Text style={{fontFamily:'Roboto',fontSize:15,color:'#FFFFFF',fontWeight:'700',height:19,width:161,marginRight:85}}></Text>
                    <TouchableOpacity><Icon5 name='keyboard-arrow-down'size={30} color={'#FFFFFF'} /></TouchableOpacity>
                  </View>
                </View>
                <View  style={{ position: 'absolute', top: 150,}}>
                      <Carousel
                        data={data}
                        renderItem={renderItem3}
                        sliderWidth={width}
                        itemWidth={width -25} 
                        inactiveSlideScale={1}
                        inactiveSlideOpacity={1}
                        enableSnap
                        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollx } } }], { useNativeDriver: false })}
                        scrollEventThrottle={16}
                      />
                </View>
                <View style={{position:'absolute',left:15,top:305}}><Paginator data={data} scrollX={scrollx} /></View>
                <View style={{height:140,width:width,borderBottomWidth:1,borderBottomColor:'#BDBDBD',position:'absolute',top:370}}>
                       <View style={{height:23,width:120,backgroundColor:'#F2F2F2',marginLeft:20,borderRadius:5}}/>
                        <FlatList
                          data={catData}
                          renderItem={renderItem4}
                          horizontal
                          showsHorizontalScrollIndicator={false}
                          bounces={false}
                          style={{ position: 'absolute', top: 47, paddingHorizontal: 15 }}
                        />
                </View>
                <View style={{marginTop:20,width:width,position:'absolute',top:520}}>
                      <View style={{flexDirection:'row',width:375,justifyContent:'space-between'}}>                  
                          <View style={{height:23,width:150,backgroundColor:'#F2F2F2',marginLeft:20,borderRadius:5}}/>
                          <TouchableOpacity style={{position:'absolute',right:0,height:14,width:42,borderRadius:7,backgroundColor:'#34A853'}} ></TouchableOpacity>
                      </View>  
                      <FlatList data={DealData} renderItem={()=>(
                        <View>
                            <View style={{marginRight:15,flexDirection:'row',}}>
                                 <View  style={{marginHorizontal:10,height:130,width:130,backgroundColor:'#F2F2F2',borderRadius:7}} /> 
                            </View>
                        </View>
                           )}
                           horizontal
                           showsHorizontalScrollIndicator={false}
                           bounces={false}
                           style={{ position: 'absolute', top: 37,paddingHorizontal:15 }}
                        /> 
                </View>
                <View style={styles.in}>
                  <Image source={require('./assets2/frame.png')}/>
                </View>
                <View style={{flexDirection:'row',width:375,position:'absolute',top:height+10}}>                  
                       <View style={{height:23,width:150,backgroundColor:'#F2F2F2',borderRadius:5}}/>
                       <TouchableOpacity style={{position:'absolute',right:0,height:14,width:42,borderRadius:7,backgroundColor:'#34A853'}} ></TouchableOpacity>
                </View> 
                <View style={{width:width,position:'absolute',top:height+50}}>
                <View style={{height:18,width:80,backgroundColor:'#F2F2F2',marginLeft:20,borderRadius:5}}/>
                  <FlatList data={Data2} renderItem={()=>(
                    <View>
                        <View style={{marginHorizontal:5,flexDirection:'column',marginRight:25}}>
                          <View style={{height:110,width:110,backgroundColor:"#F8F8F8",alignItems:'center',justifyContent:'center'}}>
                              <View style={styles.dis}></View>
                              <View style={styles.ad}></View>
                          </View>
                          <View style={{height:51,width:110}}>
                          </View>
                        </View>
                    </View>
                         )}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  bounces={false}
                  style={{ position: 'absolute', top: 37,paddingHorizontal:15 }}
                    /> 
                </View>
                <View style={{width:width,position:'absolute',top:height+275,}}>
                  <View style={{height:18,width:80,backgroundColor:'#F2F2F2',marginLeft:20,borderRadius:5}}/>
                  <FlatList data={Data3} renderItem={()=>(
                    <View>
                        <View style={{marginHorizontal:5,flexDirection:'column',marginRight:25}}>
                          <View style={{height:110,width:110,backgroundColor:"#F8F8F8",alignItems:'center',justifyContent:'center'}}>
                            <View style={styles.dis}></View>
                            <View style={styles.ad}></View>
                          </View>
                          <View style={{width:110,height:52}}>
                          </View>
                        </View>
                    </View>    
                         )}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  bounces={false}
                  style={{ position: 'absolute', top: 37,paddingLeft:15,}}
                    /> 
                </View>
            </View>:
            active?null:
            <View style={styles.ab}>
              <View style={[{backgroundColor: '#05BC66',width: ellipseSize, height: ellipseSize, borderRadius: ellipseSize / 2.5, position: 'absolute', top: -ellipseSize / 1.8 }]} />
                <View style={{ position:'absolute', top:50,left:20, flexDirection:'row',}}>
                        <View style={styles.searchBar}>
                          <Icon name='search' size={23} color={'gray'} style={{marginTop:6}} />
                          <TextInput
                           style={{height:40,width:241,marginLeft:3}}
                           placeholder="Search for fruits,vegetables,groce..."

                           value={searchText}
                           onChangeText={handleSearch}
                          />
                        </View >
                        <View style={{flexDirection:"row",marginLeft:15,marginTop:10}}>
                           <Icon1 name="email-outline" size={30} color={'white'} style={{marginRight:15,marginTop:-3}}/>
                           <Icon2 name='bell' size={25}  color={'white'}/>
                           </View>
                </View>
                <View style={{position:'absolute',top:110,flexDirection:'row',width:width}}>
                  <View style={{flexDirection:'row',height:21,width:66,position:'absolute',left:20}}>
                     <Icon4 name='location'   color={"#FFFFFF"} size={22} />
                     <Text style={{fontFamily:'Roboto',fontSize:15,color:'#FFFFFF',height:19,width:66}}>Sent to</Text>
                  </View>
                  <View style={{flexDirection:'row',height:21,width:284,position:'absolute',right:20}}>
                    <Text style={{fontFamily:'Roboto',fontSize:15,color:'#FFFFFF',fontWeight:'700',height:19,width:161,marginRight:85}}>Madhurawada, Vizag</Text>
                    <TouchableOpacity><Icon5 name='keyboard-arrow-down'size={30} color={'#FFFFFF'} /></TouchableOpacity>
                  </View>
                </View>
                <View  style={{ position: 'absolute', top: 150,}}>
                      <Carousel
                        data={data}
                        renderItem={renderItem}
                        sliderWidth={width}
                        itemWidth={width -25} 
                        inactiveSlideScale={1}
                        inactiveSlideOpacity={1}
                        enableSnap
                        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollx } } }], { useNativeDriver: false })}
                        scrollEventThrottle={16}
                      />
                </View>
                <View style={{position:'absolute',left:15,top:305}}><Paginator data={data} scrollX={scrollx} /></View>
                <View style={{height:150,width:width,borderBottomWidth:1,borderBottomColor:'#BDBDBD',position:'absolute',top:370}}>
                       <Text style={[styles.ce,{left:20,}]}>Categories</Text>
                       {loading ? (
                        <Text style={{fontFamily:'Poppins',fontSize:20,fontWeight:'700',color:'#000000',textAlign:'center',marginTop:50}}>Loading...</Text>
                        ) : (
                        <FlatList
                          data={catData}
                          renderItem={renderItem2}
                          horizontal
                          showsHorizontalScrollIndicator={false}
                          bounces={false}
                          style={{ position: 'absolute', top: 47, paddingHorizontal: 15 }}
                        />
                      )}
    
                </View>
                <View style={{marginTop:20,width:width,position:'absolute',top:520}}>
                      <View style={{flexDirection:'row',width:375,marginHorizontal:20}}>                  
                       <Text style={[styles.ce,{left:0}]}>Special Deals</Text>
                       <TouchableOpacity style={{position:'absolute',right:0}} ><Text style={styles.ce2}>See all</Text></TouchableOpacity>
                      </View>  
                      <FlatList data={DealData} renderItem={({ item }: any)=>(
                        <View>
                            <View style={{marginRight:15,flexDirection:'row',}}>
                                 <Image source={item.img1} style={{marginHorizontal:10}} /> 
                            </View>
                        </View>
                           )}
                           horizontal
                           showsHorizontalScrollIndicator={false}
                           bounces={false}
                           style={{ position: 'absolute', top: 37,paddingHorizontal:15 }}
                        /> 
                </View>
                <View style={styles.in}>
                  <Image source={require('./assets2/frame.png')}/>
                  <Image source={require('./assets2/boy.png')} style={{position:'absolute',right:0,bottom:0}} />
                  <View style={{height:121,width:212,position:'absolute',top:10,left:12}}>
                    <View style={{height:67,width:201}}>
                    <Text style={styles.in2}>Invite friends</Text>
                    <Text style={styles.in3}>You get 100 credit for every friend you invite on the app</Text>
                    </View>
                    <TouchableOpacity style={styles.btn}><Text style={styles.in4}>Invite friends</Text></TouchableOpacity>
                  </View>
                </View>
                <View style={{flexDirection:'row',width:375,marginHorizontal:20,position:'absolute',top:height+10}}>                  
                       <Text style={[styles.ce,{left:0}]}>Discounted</Text>
                       <TouchableOpacity style={{position:'absolute',right:0}} ><Text style={styles.ce2}>See all</Text></TouchableOpacity>
                </View> 
                <View style={{width:width,position:'absolute',top:height+50}}>
                  <Text style={styles.cd}>Vegetables</Text>
                  <FlatList data={Data2} renderItem={({ item }: any)=>(
                    <View>
                        <View style={{marginHorizontal:5,flexDirection:'column',marginRight:25}}>
                          <View style={{height:110,width:110,backgroundColor:"#F8F8F8",alignItems:'center',justifyContent:'center'}}>
                              <View style={styles.dis}><Text style={styles.dist}>-{(((item.aprice-item.dprice)/item.aprice)*100).toFixed()}%</Text></View>
                                <Image source={item.img}/> 
                              <View style={styles.ad}><Icon3 name='plus' size={15} color={"#34A853"}/></View>
                          </View>
                          <View>
                              <Text style={{fontFamily:'Inter',fontSize:14,fontWeight:'600',color:'#323B48',height:36,width:111}}>{item.name}</Text>
                              <View style={{flexDirection:'row',width:110,height:15}}>
                                <Text style={{fontFamily:'Inter',fontSize:13,fontWeight:'600',color:'#34A853'}}>RS.{item.dprice}</Text>
                                <Text style={{fontFamily:'Inter',fontSize:11,fontWeight:'600',color:'#323B48',textDecorationLine: 'line-through',textDecorationStyle: 'solid',marginLeft:2,marginTop:2}}>RS.{item.aprice}</Text>
                              </View>
                          </View>
                        </View>
                    </View>
                         )}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  bounces={false}
                  style={{ position: 'absolute', top: 37,paddingHorizontal:15 }}
                    /> 
                </View>
                <View style={{width:width,position:'absolute',top:height+275,}}>
                  <Text style={styles.cd}>Drinks</Text>
                  <FlatList data={Data3} renderItem={({ item }: any)=>(
                    <View>
                        <View style={{marginHorizontal:5,flexDirection:'column',marginRight:25}}>
                          <View style={{height:110,width:110,backgroundColor:"#F8F8F8",alignItems:'center',justifyContent:'center'}}>
                            <View style={styles.dis}><Text style={styles.dist}>{item.discount}</Text></View>
                            <Image source={item.img} /> 
                            <View style={styles.ad}><Icon3 name='plus' size={15} color={"#34A853"}/></View>
                          </View>
                          <View style={{flexDirection:'column',width:110,height:52}}>
                            <Text style={{fontFamily:'Inter',fontSize:14,fontWeight:'600',color:'#323B48',height:36,width:111}}>{item.name}</Text>
                            <Text style={{fontFamily:'Inter',fontSize:13,fontWeight:'600',color:'#323B48'}}>RS.{item.price}</Text>
                          </View>
                        </View>
                    </View>    
                         )}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  bounces={false}
                  style={{ position: 'absolute', top: 37,paddingLeft:15,}}
                    /> 
                </View>
            </View>}
            <Modal visible={visable} transparent={true}>
             <View  style={{flex:1,backgroundColor:"rgba(0,0,0,0.5)",justifyContent:'center',alignItems:'center'}}>
                <View style={styles.alert}>
                  <View style={styles.text}>
                     <Text style={styles.title}>“Boxaio” Would Like To Send You Notifications</Text>
                     <Text style={styles.des}>Notifications may include alerts, sounds, and icon badges. These can be configured in Settings.</Text>
                  </View>
                  <View style={{width:273,height:43,flexDirection:'row'}}>
                    <TouchableOpacity style={styles.act} onPress={()=>setVisable(false)}>
                       <Text style={[styles.al,{color:'#787982'}]}>Don't Allow</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.act} onPress={()=>setVisable(false)}>
                       <Text style={[styles.al,{color:'#34A853'}]}>Allow</Text>
                    </TouchableOpacity>
                  </View>
                </View>
             </View>
            </Modal>
    </ScrollView>
  );
};

export default Shop;

const styles = StyleSheet.create({
  ab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    height: height*1.65,
  },
  ce: {
    fontSize: 22,
    color: "#181725",
    fontFamily:'Poppins',
    lineHeight:22,
    letterSpacing:0.5,
    fontWeight:'700',
    position:'absolute',
    
  },
  ad:{height:26,width:26,borderRadius:2.6,position:'absolute',right:5,bottom:3,backgroundColor:"#FFFFFF",alignItems:'center',justifyContent:'center'},
  dist:{color:"#FFFFFF",fontSize:14,fontFamily:"Inter",fontWeight:'600'},
  ce1:{
    fontSize:13,
    fontFamily:'Roboto',
    lineHeight:20,
    color:'gray',
    marginTop:10,
    fontWeight:'700'
  },
  dis:{height:19,width:42,borderRadius:4,backgroundColor:'#E81F2B',position:'absolute',right:5,alignItems:'center',justifyContent:'center',top:7},
  ce2:{
    fontSize:14,
    fontFamily:'Inter',
    color:'#34A853',
    fontWeight:'bold',
  },
  searchBar: {
    width: 281,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    backgroundColor:'white',
    flexDirection:'row'
  },
  box:{
    height: 163,
       width:337,
       backgroundColor: '#23CD91',
       flexDirection: 'row',
       borderRadius: 20,
       marginLeft:20,
       overflow:'hidden' 
  },
  img:{
    position:'absolute',
    right:0,
  },
  cd:{fontFamily:"Poppins",fontSize:18,fontWeight:'700',color:'#000000',marginLeft:20},
 in: {height:149,width:380.06,backgroundColor:'#D6EEDD',borderRadius:6,position:'absolute',top:730},
 in2:{ fontSize:29,fontFamily:'Inter',fontWeight:'bold',height:31,width:201,color:'#323B48'},
 in3:{ fontSize:14,fontFamily:'Roboto',fontWeight:'600',height:32,width:151,marginTop:5,color:'#323B48'},
 in4:{ fontSize:14,fontFamily:'Inter',fontWeight:'300',color:'#FFFFFF'},
 img2:{height:53,width:54,backgroundColor:'#D6EEDD',borderRadius:15,alignItems:'center',justifyContent:'center'},
 btn:{height:40,width:152,borderRadius:6,backgroundColor:'#34A853',alignItems:'center',justifyContent:'center',marginTop:20},
 title:{
  fontFamily:"Poppins",
  fontSize:19,
  fontWeight:"700",
  lineHeight:22,
  textAlign:"center",
  color:'#000000'
 },
 des:{
  fontFamily:"Poppins",
  fontSize:17,
  fontWeight:"400",
  lineHeight:21,
  textAlign:"center",
  color:'#787982'
 },
 al:{
  fontFamily:"Poppins",
  fontSize:16,
  fontWeight:"500",
  lineHeight:21,
  textAlign:"center"
 },
 text:{width:273,height:168,padding:16,gap:8,borderBottomWidth:1,borderBottomColor:'#E5E5E5'},
 alert:{height:211,width:273,backgroundColor:'#FFF',borderRadius:8},
 act:{width:136.5,borderRightWidth:1,borderRightColor:'#E5E5E5',alignItems:'center',justifyContent:'center'}
});
