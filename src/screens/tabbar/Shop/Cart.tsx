// import { Dimensions, StyleSheet, Text, View,Image,FlatList, TouchableOpacity } from 'react-native'
// import React, { useEffect, useState } from 'react'
// import Icon from 'react-native-vector-icons/AntDesign'
// import Icon2 from 'react-native-vector-icons/Ionicons'
// const{width,height}=Dimensions.get('screen')
// import Icon4 from 'react-native-vector-icons/Entypo'
// const Cart = (props:any) => {
//   const [selectAll, setSelectAll] = useState(false);
//   const [totalPrice, setTotalPrice] = useState(0);
//   const [quantities, setQuantities] = useState<{ [key: number]: number }>({});
//     const [ver,setVer]=useState<number[]>([]);
//     const[data,setData]=useState([
//         {
//             id:1,
//             img:require('../assets2/tom.png'),
//             name:'Tomato',
//             quantity:'1Kg',
//             price:100
//         },
//         {
//             id:2,
//             img:require('../assets2/carr.png'),
//             name:'Carrot',
//             quantity:'1Kg',
//             price:100
//         }
//     ])
//     useEffect(() => {
//       const allSelected = data.every(item => ver.includes(item.id));
//       setSelectAll(allSelected);
//       let totalPrice = 0;
//       data.forEach(item => {
//         if (ver.includes(item.id)) 
//           {
//             totalPrice += item.price * (quantities[item.id] || 1);
//           }
//       });
//       if (totalPrice > 0) {
//         totalPrice += 150;
//       }
//       setTotalPrice(totalPrice);
//     }, [ver, data, quantities]);
    
//     const toggle = (id: number) => {
//       setVer(prevState => {
//         if (prevState.includes(id)) 
//           {
//             const updatedVer = prevState.filter(eid => eid !== id);
//               setTotalPrice(prevTotalPrice => prevTotalPrice - (data.find(item => item.id === id)?.price ?? 0));
//               return updatedVer; 
//           } 
//           else 
//           {
//             const updatedVer = [...prevState, id];
//             setTotalPrice(prevTotalPrice => prevTotalPrice + (data.find(item => item.id === id)?.price ?? 0));
//             return updatedVer;
//           }
//       });
//     };    
//     const handleQuantityChange = (itemId: number, value: number) => {
//       setQuantities(prevState => ({
//         ...prevState,
//         [itemId]: prevState[itemId] ? Math.max(prevState[itemId] + value, 1) : 1
//       }));
//       if (ver.includes(itemId)) 
//         {
//             const item = data.find(item => item.id === itemId);
//             if (item) 
//               {
//                   const newQuantity = (quantities[itemId] || 0) + value;
//                   if (newQuantity >= 1) 
//                     {
//                       const priceChange = item.price * value;
//                       setTotalPrice(prevTotalPrice => prevTotalPrice + priceChange);
//                     } 
//                     else 
//                     {
//                       setQuantities(prevState => ({
//                         ...prevState,
//                         [itemId]: 1
//                       }));
//                     }
//                }
//         }
//     };
//     const selectAllItems = () => {
//       setSelectAll(!selectAll);
//       if (!selectAll) 
//         {
//           let totalPrice = 0;
//           data.forEach(item => {
//             if (!ver.includes(item.id))
//               {
//                totalPrice += item.price;
//               }
//           });
//           setTotalPrice(totalPrice);
//           const allIds = data.map(item => item.id);
//           setVer(allIds);
//         } 
//         else 
//         {
//           setVer([]);
//           setTotalPrice(0);
//         }
//     };
    
//     const renderItem=({item}:any)=>(
//         <View style={styles.cont2}>
//          <View style={{width:width-82,height:101,flexDirection:'row',alignItems:'center',right:5,justifyContent:"space-between"}}>
//             <Icon2 name={ver.includes(item.id)?"radio-button-on":"radio-button-off"} onPress={()=>toggle(item.id)} size={21} color={ver.includes(item.id)?"#E55223":"black"}/>
//             <View style={{height:89,width:91,backgroundColor:'#F4FAFF',borderRadius:10,alignItems:'center',justifyContent:"center"}}><Image source={item.img}/></View>
//             <View>
//                <Text style={styles.h1}>{item.name}</Text>
//                <Text style={styles.h2}>{item.quantity}, RS.{(item.price).toPrecision(4)}</Text>
//             </View>
//             <View style={styles.rr}>
//                 <TouchableOpacity style={[styles.lsg,{backgroundColor:'#F4FAFF'}]} onPress={() => handleQuantityChange(item.id, -1)}>
//                     <Icon4 name="minus" size={15} color={"#53B175"}/>
//                 </TouchableOpacity>
//                     <Text style={styles.gt}>{quantities[item.id] || 1}</Text>
//                 <TouchableOpacity style={[styles.lsg,{backgroundColor:'#23AA49'}]} onPress={() => handleQuantityChange(item.id, 1)}>
//                     <Icon4 name="plus" size={15} color={"white"}/>
//                 </TouchableOpacity>
//             </View>
//           </View>  
//         </View>
//     )
//   return (
//        <View style={styles.cont}>
//           <View style={styles.head}>
//               <View style={styles.nbk}>
//                 <Icon name='left' size={20} color={'#000000'} onPress={() => props.navigation.goBack()} />
//               </View>
//               <Text style={styles.hd}>Cart</Text>
//           </View>
//           <View  style={{ top: 50, width: width - 50, }}> 
//             <FlatList data={data} renderItem={renderItem}
//             showsVerticalScrollIndicator={false}
//             bounces={false}
//             />
//           </View>
//           <View style={{ width: width - 50, height: 73, backgroundColor: "#F8F8F8", justifyContent: "space-between", alignItems: "center", flexDirection: "row", paddingHorizontal: 10,top:55 }}>
//               <TouchableOpacity style={{ width: 185, height: 22, flexDirection: "row",gap:12,}} onPress={selectAllItems}>
//                 <Icon2 name={selectAll ? "radio-button-on" : "radio-button-off"} size={21} color={selectAll?"#E55223":"black"} />
//                 <Text style={{ fontFamily: 'Poppins', fontSize: 18 ,fontWeight:'500',color:'#000000'}}>Select All</Text>
//               </TouchableOpacity>
//               <TouchableOpacity style={{ width: 132, height: 41, borderRadius: 5, alignItems: "center", justifyContent: "center", backgroundColor: "#FFC107" }}>
//                 <Text style={{ fontFamily: 'Poppins', fontSize: 18 }}>Delete</Text>
//               </TouchableOpacity>
//           </View> 
//           <TouchableOpacity style={{ width: 164,height:16,gap:6,alignItems: "center",justifyContent: "center",flexDirection:'row',alignSelf:'center',top:90}}>
//                 <Text style={{ fontFamily: 'Inter',fontWeight:'700', fontSize: 13,color:'#34A853',top:-2.5}}>View suggested products</Text>
//                 <Icon name='right' size={13} color={'#34A853'} />
//           </TouchableOpacity>
//           <TouchableOpacity style={{ width: width - 50, height: 54, backgroundColor: "#EDF2F7", justifyContent: "space-between", alignItems: "center", flexDirection: "row", paddingHorizontal: 10,position:'absolute',bottom:80,alignSelf:'center' }}>
//               <View style={{ width: 185, height: 22, flexDirection: "row",gap:12,}}>
//                 <Icon name='shoppingcart' size={24} color={"8B94A1"} />
//                 <Text style={{ fontFamily: 'Inter', fontSize: 16,fontWeight:'500',color:'#8B94A1'}}>Checkout</Text>
//               </View>
//               <View style={{ width:84, height: 30, borderRadius: 5, alignItems: "center", justifyContent: "space-between",}}>
//                 <Text style={{ fontFamily: 'Inter', fontSize: 14,fontWeight:'700',color:'#9BA3AF'}}>RS.{(totalPrice).toPrecision(5)}</Text>
//                 <Text style={{ fontFamily: 'Inter', fontSize: 10,fontWeight:'700',color:'#9BA3AF'}}>plus delivery fee</Text>
//               </View>
//           </TouchableOpacity> 
//       </View>
//   )
// }

// export default Cart

// const styles = StyleSheet.create({
//     cont:{
        
//         backgroundColor:'#FFFFFF',
//         paddingHorizontal:25,
//         width:width,
//         height:height
//     },
//     hd:{
//         color:'#000',
//         fontWeight:'bold',
//         fontFamily:'Poppins',
//         fontSize:20,
//         lineHeight:30,
//         textAlign:'center'
//     },
//     head:{
//         top:24,
//         flexDirection:'row',
//         justifyContent:'center',
//         alignItems:'center',
//         width:width-50,
//         height:44,
//         alignSelf:'center'
//     },
//     nbk:{
//        left:-133,
//        height:44,
//        width:44,
//        alignItems:'center',
//        justifyContent:'center',
//        backgroundColor:'#FFF',
//        borderRadius:22,
//        shadowColor: '#000',
//        shadowOffset: { width: 0, height: 2 },
//        shadowOpacity: 0.5,
//        shadowRadius: 2,
//        elevation: 2,
//     },
//     cont2:{
//         shadowColor: '#000',
//         shadowOffset: { width: 2, height: 2},
//         shadowOpacity: 0.5,
//         shadowRadius: 0.5,
//         elevation:0.5,
//         borderTopWidth:1,
//         borderTopColor:'#FFFFFF',
//         flexDirection:'row',
//         width:width-50,
//         height:117,
//         alignItems:'flex-end',
//         justifyContent:'center',
//         marginBottom:20 ,
//     },
//     h1:{
//         fontFamily:'Poppins',
//         fontSize:14,
//         fontWeight:"600",
//         lineHeight:21,
//         color:'#000000'
//     },
//     h2:{
//         fontFamily: 'Poppins',
//         fontSize: 16,
//         fontWeight:"400",
//         lineHeight:24,
//         textAlign:'left',
//         color:'#000000'
//     },
//     lsg:{
//         height:24,
//         width:24,
//         borderRadius:12,
//         alignItems:"center",
//         justifyContent:"center"
//     },
//     rr:{
//         width:71,
//         height:89,
//         backgroundColor:'#FFFFFF',
//         flexDirection:"row",
//         justifyContent:"space-between",
//         alignItems:"flex-end"
//     },
//     gt:{
//         fontFamily:"Poppins",
//         fontSize:16,
//         fontWeight:"900",
//         lineHeight:21,
//         color:"#151515"
//     },
// })
import { Dimensions, StyleSheet, Text, View, Image, FlatList, TouchableOpacity, TouchableWithoutFeedback } from 'react-native'
import React, { useEffect, useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Ionicons'
import Icon3 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon4 from 'react-native-vector-icons/Entypo'

const { width, height } = Dimensions.get('screen')

const Cart = (props: any) => {
  const [selectAll, setSelectAll] = useState(false);
  const [totalPrice, setTotalPrice] = useState(0);
  const [quantities, setQuantities] = useState<{ [key: number]: number }>({});
  const [ver, setVer] = useState<number[]>([]);
  const data = [
    {
      id: 1,
      img: require('../assets2/tom.png'),
      name: 'Tomato',
      quantity: '1Kg',
      price: 100
    },
    {
      id: 2,
      img: require('../assets2/carr.png'),
      name: 'Carrot',
      quantity: '1Kg',
      price: 100
    }
  ];
  useEffect(() => {
    const allSelected = data.every(item => ver.includes(item.id));
    setSelectAll(allSelected);
    let totalPrice = 0;
    data.forEach(item => {
      if (ver.includes(item.id)) {
        totalPrice += item.price * (quantities[item.id] || 1);
      }
    });
    if (totalPrice > 0) {
      totalPrice +=50;
    }
    setTotalPrice(totalPrice);
  }, [ver, data, quantities]);
  const toggle = (id: number) => {
    setVer(prevState => {
      if (prevState.includes(id)) {
        const updatedVer = prevState.filter(eid => eid !== id);
        setTotalPrice(prevTotalPrice => prevTotalPrice - (data.find(item => item.id === id)?.price ?? 0));
        setQuantities(prevQuantities => ({
          ...prevQuantities,
          [id]: 0 
        }));
        return updatedVer; 
      } else {
        const updatedVer = [...prevState, id];
        setTotalPrice(prevTotalPrice => prevTotalPrice + (data.find(item => item.id === id)?.price ?? 0));
        setQuantities(prevQuantities => ({
          ...prevQuantities,
          [id]: 1
        }));
        return updatedVer;
      }
    });
  };
  const handleQuantityChange = (itemId: number, value: number) => {
    if (ver.includes(itemId)) {
      if (quantities[itemId] === 1 && value === -1) {
        return;
      }
    }
    setQuantities(prevState => ({
      ...prevState,
      [itemId]: prevState[itemId] ? Math.max(prevState[itemId] + value, 0) : 0
    }));
    if (ver.includes(itemId)) {
      const item = data.find(item => item.id === itemId);
      if (item) {
        const newQuantity = (quantities[itemId] || 0) + value;
        if (newQuantity >= 0) {
          const priceChange = item.price * value;
          setTotalPrice(prevTotalPrice => prevTotalPrice + priceChange);
        }
      }
    }
  };
  const selectAllItems = () => {
    setSelectAll(!selectAll);
    if (!selectAll) 
      {
          let totalPrice = 0;
          data.forEach(item => {
            if (!ver.includes(item.id)) 
              {
                totalPrice += item.price;
                setQuantities(prevState => ({
                  ...prevState,
                  [item.id]: 1
                }));
              }
          });
          setTotalPrice(totalPrice + 150); 
          const allIds = data.map(item => item.id);
          setVer(allIds);
      } 
      else 
      {
        setVer([]);
        setTotalPrice(0);
        setQuantities({});
      }
  };
  const renderItem = ({ item }: any) => (
    <View style={styles.cont2}>
      <View style={styles.frame}>
        <Icon2 name={ver.includes(item.id) ? "radio-button-on" : "radio-button-off"} onPress={() => toggle(item.id)} size={21} color={ver.includes(item.id) ? "#E55223" : "black"} />
        <View style={styles.img}><Image source={item.img} /></View>
        <View>
          <Text style={styles.h1}>{item.name}</Text>
          <Text style={styles.h2}>{item.quantity}, RS.{(item.price).toPrecision(4)}</Text>
        </View>
        <View style={styles.rr}>
          <TouchableOpacity style={[styles.lsg, { backgroundColor: '#F4FAFF' }]} onPress={() => handleQuantityChange(item.id, -1)}>
            <Icon4 name="minus" size={15} color={"#53B175"} />
          </TouchableOpacity>
          <Text style={styles.gt}>{quantities[item.id] || 0}</Text>
          <TouchableOpacity style={[styles.lsg, { backgroundColor: '#23AA49' }]} onPress={() => handleQuantityChange(item.id, 1)}>
            <Icon4 name="plus" size={15} color={"white"} />
          </TouchableOpacity>
        </View>
      </View>  
    </View>
  );

  return (
    <View style={styles.cont}>
      <View style={styles.head}>
        <TouchableOpacity style={styles.nbk} onPress={() => props.navigation.goBack()}>
          <Icon name='left' size={20} color={'#000000'}  />
        </TouchableOpacity>
        <Text style={styles.hd}>Cart</Text>
      </View>
      {selectAll||ver.length>0?(totalPrice<500?(
      <View style={[styles.me,{backgroundColor:'#FFF1F0',}]}>
        <Icon3 name='information' size={14} color={"#D23E3B"}/>
        <Text style={[styles.no,{ color:'#D23E3B'}]}>You haven’t reached the minimum order value of RS 500</Text> 
      </View>):(
      <View style={[styles.me,{backgroundColor:'#F1FFE9',justifyContent:'flex-start',paddingHorizontal:16}]}>
        <Icon3 name='information' size={14} color={"#6FA84E"}/>
        <Text style={[styles.no,{ color:'#6FA84E'}]}>You’re good to go!</Text> 
      </View>)):null}
      <View  style={{ top: 50, width: width - 50, }}> 
        <FlatList data={data} renderItem={renderItem} showsVerticalScrollIndicator={false} bounces={false} />
      </View>
      <View style={styles.all}>
        <TouchableOpacity style={{ width: 185, height: 22, flexDirection: "row", gap: 12 }} onPress={selectAllItems}>
          <Icon2 name={selectAll ? "radio-button-on" : "radio-button-off"} size={21} color={selectAll ? "#E55223" : "black"} />
          <Text style={{ fontFamily: 'Poppins', fontSize: 18 ,fontWeight: '500', color: '#000000' }}>{selectAll?'Deselect All':'Select All'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.del}>
          <Text style={{ fontFamily: 'Poppins', fontSize: 18 }}>Delete</Text>
        </TouchableOpacity>
      </View> 
      <TouchableOpacity style={styles.sm}>
        <Text style={styles.sim}>View suggested products</Text>
        <Icon name='right' size={13} color={'#34A853'} />
      </TouchableOpacity>
      <TouchableOpacity style={[styles.ad,{backgroundColor:totalPrice<500?"#EDF2F7":'#34A853'}]}>
          <View style={{ width: 185, height: 22, flexDirection: "row", gap: 12 }}>
            <Icon name='shoppingcart' size={24} color={totalPrice<500?"#8B94A1":'#FFFFFF'} />
            <Text style={[styles.ck,{color:totalPrice<500?"#8B94A1":'#FFFFFF'}]}>Checkout</Text>
          </View>
          <View style={styles.pk}>
            <Text style={[styles.pr,{fontSize: 14,color:totalPrice<500?"#9BA3AF":'#FFFFFF'}]}>RS.{(totalPrice).toPrecision(5)}</Text>
            <Text style={[styles.pr,{fontSize: 10,color:totalPrice<500?"#9BA3AF":'#FFFFFF'}]}>plus delivery fee</Text>
          </View>
      </TouchableOpacity> 
    </View>
  );
}

export default Cart;

const styles = StyleSheet.create({
  cont: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 25,
    width: width,
    height: height
  },
  hd: {
    color: '#000',
    fontWeight: 'bold',
    fontFamily: 'Poppins',
    fontSize: 20,
    lineHeight: 30,
    textAlign: 'center'
  },
  head: {
    top: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: width - 50,
    height: 44,
    alignSelf: 'center'
  },
  nbk: {
    left: -133,
    height: 44,
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    borderRadius: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 2,
  },
  cont2: {
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2},
    shadowOpacity: 0.5,
    shadowRadius: 0.5,
    elevation: 0.5,
    borderTopWidth: 1,
    borderTopColor: '#FFFFFF',
    flexDirection: 'row',
    width: width - 50,
    height: 117,
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 20 ,
  },
  h1: {
    fontFamily: 'Poppins',
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 21,
    color: '#000000'
  },
  h2: {
    fontFamily: 'Poppins',
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
    textAlign: 'left',
    color: '#000000'
  },
  lsg: {
    height: 24,
    width: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center"
  },
  rr: {
    width: 71,
    height: 89,
    backgroundColor: '#FFFFFF',
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end"
  },
  gt: {
    fontFamily: "Poppins",
    fontSize: 16,
    fontWeight: "900",
    lineHeight: 21,
    color: "#151515"
  },
  ad:{ 
    width: width - 50, 
    height: 54, 
    justifyContent: "space-between", 
    alignItems: "center", 
    flexDirection: "row", 
    paddingHorizontal: 10,
    position:'absolute',bottom:80,
    alignSelf:'center',
    borderRadius:4
  },
  ck:{ fontFamily: 'Inter', fontSize: 16, fontWeight: '500',},
  pk:{ width: 84, height: 30, borderRadius: 5, alignItems: "center", justifyContent: "space-between" },
  pr:{ fontFamily: 'Inter', fontWeight: '700',},
  sm:{ width: 164, height: 16, gap: 6, alignItems: "center", justifyContent: "center", flexDirection: 'row', alignSelf: 'center', top: 90 },
  sim:{ fontFamily: 'Inter', fontWeight: '700', fontSize: 13, color: '#34A853', top: -2.5 },
  all:{ width: width - 50, height: 73, backgroundColor: "#F8F8F8", justifyContent: "space-between", alignItems: "center", flexDirection: "row", paddingHorizontal: 10,top:55 },
  del:{ width: 132, height: 41, borderRadius: 5, alignItems: "center", justifyContent: "center", backgroundColor: "#FFC107" },
  img:{ height: 89, width: 91, backgroundColor: '#F4FAFF', borderRadius: 10, alignItems: 'center', justifyContent: "center" },
  frame:{ width: width - 82, height: 101, flexDirection: 'row', alignItems: 'center', right: 5, justifyContent: "space-between" },
  me:{
    width:width-50,
    height:36,
    gap:12,
    flexDirection:'row',
    top:45,
    alignItems:'center',
    justifyContent:'center'
  },
  no:{
    fontFamily:'Inter',
    fontSize:12,
    fontWeight:'500',
    lineHeight: 19,
  }

});
