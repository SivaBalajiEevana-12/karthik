import { StyleSheet,View,Text, Image, TextInput, TouchableOpacity, Dimensions } from 'react-native'
import Intro from './screens/stactnav/Intro'
import Mobile from './screens/stactnav/Mobile'
import Otp from './screens/stactnav/Otp'
import Second from './screens/stactnav/Second'
import Login from './screens/stactnav/Login'
import Location from './screens/stactnav/Location'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs' 
import Shop from './screens/tabbar/Shop'
import Favourite from './screens/tabbar/Favourite'
import Profile from './screens/tabbar/Profile'
import Temper from './screens/stactnav/Temper'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/Octicons'
import Icon2 from 'react-native-vector-icons/SimpleLineIcons'
import Icon3 from 'react-native-vector-icons/Ionicons'
import Icon5 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon6 from 'react-native-vector-icons/Feather'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React, { useEffect, useState } from 'react'
import Sign from './screens/stactnav/Sign'
import SplashScreen from 'react-native-splash-screen'
import Orders from './screens/tabbar/account/Orders'
import Track from './screens/tabbar/account/Track'
import Notify from './screens/tabbar/account/Notify'
import Aboutme from './screens/tabbar/account/Aboutme'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ActivityIndicator } from 'react-native'
import Toast, { BaseToast, BaseToastProps, ErrorToast } from 'react-native-toast-message';
import AddAddress from './screens/tabbar/account/AddAddress'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Vege from './screens/tabbar/Shop/Vege'
import Fruits from './screens/tabbar/Shop/Fruits'
import Mne from './screens/tabbar/Shop/Mne'
import Drink from './screens/tabbar/Shop/Drink'
import Bake from './screens/tabbar/Shop/Bake'
const {width,height}=Dimensions.get("screen")
import Details from './screens/tabbar/Shop/Details'
import axios from 'axios'
import Category from './screens/tabbar/Category'
import Myoder from './screens/tabbar/Myoder'
import Cart from './screens/tabbar/Shop/Cart'
import {APP_API} from '@env'
const stack=createNativeStackNavigator()
 const Tab=createBottomTabNavigator()
 const Slide = createMaterialTopTabNavigator();
const toastConfig = {
  success: (props: React.JSX.IntrinsicAttributes & BaseToastProps) => (
    <BaseToast
      {...props}
      style={{ 
        borderLeftColor:'green',
        borderLeftWidth:7,
        width:'90%',
        height:70,
        borderRightColor:'green',
        borderRightWidth:7,
      }}
      contentContainerStyle={{paddingHorizontal:15}}
      text1Style={{
        fontSize:17,
        fontWeight:'700',
      }}
      text2Style={{
        fontSize:15,
      }}
    />
  ),
  error: (props: React.JSX.IntrinsicAttributes & BaseToastProps) => (
    <ErrorToast
      {...props}
      text2NumberOfLines={3}
      style={{ 
        borderLeftColor:'red',
        borderLeftWidth:7,
        width:'90%',
        height:70,
        borderRightColor:'red',
        borderRightWidth:7,
      }}
      contentContainerStyle={{paddingHorizontal:15}}
      text1Style={{
        fontSize:17,
        fontWeight:'700',
      }}
      text2Style={{
        fontSize:14,
      }}
    />
  )
};
 function MyTabs(props: any) {
  const [searchText, setSearchText] = useState('');
  const {name } = props.route.params;
  const [catData, setCatData] = useState([
    {
      id:"1",
      imgUrl:require('./screens/assets/vege.png'),
      code:"veg",
      name:'Vegetables',
    },
    {
      id:'2',
      imgUrl:require('./screens/assets/fruits.png'),
      code:"fruits",
      name:'Fruits',
    },
    {
      id:'3',
      imgUrl:require('./screens/assets/meat.png'),
      code:"meat",
      name:'Meat & Eggs',
    },
    {
      id:'4',
      imgUrl:require('./screens/assets/milk.png'),
      code:"drinks",
      name:'Drinks',
    },
    {
      id:'5',
      imgUrl:require('./screens/assets/bakery.png'),
      code:"bakery",
      name:'Bakery',
    }
  ]); 
  const componentMap: Record<string, React.ComponentType<any>> = {
    'veg': Vege,
    'fruits': Fruits,
    'meat': Mne,
    'drinks': Drink,
    'bakery': Bake,
  };
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    axios.get(APP_API+"/Category")
      .then((res) => {
       setCatData(res.data);
       setLoading(false)
      })
      .catch((error) => {
        console.error("API Error:", error);
      });
  }, []);
  console.log(name)
  return (
    <>
      <View>
        <View style={{ backgroundColor: '#FFF', height: 75, paddingHorizontal: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', alignSelf: 'flex-end', width: width - 10, top: 30 }}>
            <Icon name='left' size={20} style={styles.nbk} onPress={() => props.navigation.goBack()} />
            <View style={styles.searchBar}>
              <Icon6 name='search' size={23} color={'#BDBDBD'} />
              <TextInput
                style={{ height: 40, width: 205, fontFamily: 'Inter', fontSize: 12, color: '#BDBDBD' }}
                placeholder="Search for fruits, vegetables..."
                value={searchText}
                onChangeText={setSearchText}
              />
              <Image source={require("./screens/assets/eq.png")} />
            </View>
            <Icon6 name='shopping-cart' size={25} color={'#100101'} style={{}} onPress={()=>{props.navigation.navigate('c')}}/>
          </View>
        </View>
      </View>
     <Slide.Navigator initialRouteName={(name).toString()}
        screenOptions={{
          tabBarActiveTintColor: "#34A853",
          tabBarInactiveTintColor: '#000000',
          tabBarStyle: { paddingLeft: 12, paddingVertical: 13 },
          tabBarIndicatorStyle: { height: 6, width: 66, marginLeft: 20, backgroundColor: '#51BC7D' },
          tabBarItemStyle: { alignSelf: 'center', alignItems: 'center', },
          tabBarIconStyle: { height: 54, width: 53, backgroundColor: '#D6EEDD', borderRadius: 15, alignItems: 'center', justifyContent: 'center' }
        }}   
      >      
          {catData.map((item) =>(                                 
          <Slide.Screen
            key={(item.id)}
            name={(item.code).toString()} 
            component={componentMap[item.code]}
            options={{
              tabBarIcon: () => <Image source={{uri:APP_API+"/image/"+item.imgUrl}} style={{width:45,height:35}}/>,
              tabBarLabel: (item.name).toString(),
              tabBarLabelStyle:styles.ce1,
            }}
          />
        ))}
      </Slide.Navigator>
    </>
  );
}

   
function Tabscreen()
{
  return(
  <Tab.Navigator 
  initialRouteName='s'
  screenOptions={{
    headerShown:false,
    tabBarShowLabel:false,
    tabBarStyle:{
      position:'absolute',
      bottom:0,
      right:0,
      left:0,
      backgroundColor:'white',
      height:90,
     borderTopLeftRadius:20,
     borderTopRightRadius:20
    }
  }}
  >
    <Tab.Screen
     name='s' 
     component={Shop} 
     options={{
        tabBarIcon:({focused})=>
        (
          <View style={{alignItems:'center',justifyContent:'center'}}>
            {focused?<Icon5 name="home-variant" size={24} color={"#53B175"}/>:<Icon1 name="home" size={22} color={"#181725"}/>}
            <Text style={{fontSize:12,fontFamily:"Poppins",color:"#181725"}}>Store</Text>
          </View>
        )
     }}
    />
    <Tab.Screen 
    name='e' 
    component={Category}
    options={{
      tabBarIcon:({focused})=>
      (
        <View style={{alignItems:'center',justifyContent:'center'}}>
          <Icon name="appstore-o" size={24} color={focused?"#53B175":"#181725"}/>
          <Text style={{fontSize:12,fontFamily:"Poppins",color:"#181725"}}>Categories</Text>
        </View>
      )
   }}
    />
    <Tab.Screen 
    name='c'
     component={Favourite}
     options={{
      tabBarIcon:({focused})=>
      (
        <View style={{alignItems:'center',justifyContent:'center'}}>
          <Icon2 name="layers" size={24} color={focused?"#53B175":"#181725"}/>
          <Text style={{fontSize:12,fontFamily:"Poppins",color:"#181725"}}>Favourites</Text>
        </View>
      )
   }}
     />
    <Tab.Screen
     name='f'
      component={Myoder}
      options={{
        tabBarIcon:({focused})=>
        (
          <View style={{alignItems:'center',justifyContent:'center'}}>
            <Icon3 name="basket-outline" size={24} color={focused?"#53B175":"#181725"}/>
            <Text style={{fontSize:12,fontFamily:"Poppins",color:"#181725"}}>My Order</Text>
          </View>
        )
     }}
      />
    <Tab.Screen 
    name='a' 
    component={Profile}
    options={{
      tabBarIcon:({focused})=>
      (
        <View style={{alignItems:'center',justifyContent:'center'}}>
          <Icon name="user" size={24} color={focused?"#53B175":"#181725"}/>
          <Text style={{fontSize:12,fontFamily:"Poppins",color:"#181725"}}>Profile</Text>
        </View>
      )
   }}
    />
  </Tab.Navigator>
)}
function MainNavigator() {
  return (
    <stack.Navigator 
      initialRouteName='Tabscreen'
      screenOptions={{ headerShown: false }}
    >
      <stack.Screen name='Tabscreen' component={Tabscreen} />
      <stack.Screen name='o' component={Orders}/>
      <stack.Screen name='t' component={Track}/>
      <stack.Screen name='n' component={Notify}/>
      <stack.Screen name='am' component={Aboutme}/>
      <stack.Screen name='aa' component={AddAddress}/>
      <stack.Screen name='m' component={MyTabs}/>
      <stack.Screen name='d' component={Details}/>
      <stack.Screen name='c' component={Cart}/>
      <stack.Screen name='log' component={Loginnav}/>
    </stack.Navigator>
  );
}
function Loginnav(){
  return(
  <stack.Navigator 
  initialRouteName='Intro'
  screenOptions={{
    headerShown:false

  }}>
    <stack.Screen name='Intro' component={Intro}/>
    <stack.Screen name='Intro2' component={Temper}/>
    <stack.Screen name='Second' component={Second}/>
    <stack.Screen name='Mobile' component={Mobile}/>
    <stack.Screen name='Otp' component={Otp}/>
    <stack.Screen name='Loc' component={Location}/>
    <stack.Screen name='Lo' component={Login}/>
    <stack.Screen name='Si' component={Sign}/>
    <stack.Screen name='in' component={Tabscreen}/>
    <stack.Screen name='o' component={Orders}/>
    <stack.Screen name='t' component={Track}/>
    <stack.Screen name='n' component={Notify}/>
     <stack.Screen name='am' component={Aboutme}/>
    </stack.Navigator>
  );
}

export default function App() {
  const[isLoggedIn,setIsLoggedIn]=useState(false) 
  const[isLodding,setIsLodding]=useState(true)
  async function getData() {
       const data=await AsyncStorage.getItem('isLoggedIn');
       setIsLoggedIn(data ? JSON.parse(data) : false)
       setIsLodding(false)
    }
  useEffect(()=>{
    getData();
    SplashScreen.hide()
  },[500])
  if(isLodding)
  { return(

    <SafeAreaView style={styles.dm}>
          <Image source={require('./screens/assets/icon.png')} style={{height:250,width:250,marginTop:-20,alignSelf:'center'}}/>
          <ActivityIndicator size={'large'} color={'#05BC66'} style={{height:50,marginTop:30}}/>
          <Text style={{fontFamily:'Popins',fontSize:25,fontWeight:'bold'}}>Loading....</Text>
    </SafeAreaView>
  )}
  return (
   <NavigationContainer>
   {isLoggedIn?<MainNavigator /> :<Loginnav/>}
   <Toast config={toastConfig} />
   </NavigationContainer>
  )
}


const styles = StyleSheet.create({
  dm:{
    flex:1,
    backgroundColor:'#FFF',
    alignItems:'center',
    justifyContent:'center',
  },
  searchBar: {
    width: 282,
    height: 40,
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor:'#F2F2F2',
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center'
  },
  nbk:{
    width:25,
    color:'#100101',
    right:-30
  },
  img2:{height:53,width:54,backgroundColor:'#D6EEDD',borderRadius:15,alignItems:'center',justifyContent:'center',alignSelf:'flex-start'},
  ce1:{
    fontSize:13,
    fontFamily:'Inter',
    fontWeight:'500',
    width:80,
    color:'#333333',
    textTransform:'capitalize',
  },
  ce2:{
    fontSize:13,
    fontFamily:'Inter',
    fontWeight:'500',
    width:80,
    color:'#333333',
    textTransform:'capitalize',
  }
})
// export type RootStackParamList = {
//   Intro: undefined;
//   Second:undefined;
// };