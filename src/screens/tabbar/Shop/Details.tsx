import { Dimensions, FlatList, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
const {width,height}=Dimensions.get("screen")
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3  from 'react-native-vector-icons/Ionicons'
import Icon4 from 'react-native-vector-icons/Entypo'
import { TouchableOpacity } from 'react-native'
import Frame3 from './Frame3'
import {styles} from "./Dstyle"

const Details = (props:any) => {
    const {item}=props.route.params
    const tt=parseInt(item.price)+10
    const [dd,setDd]=useState(1)
    const data=[
        {  
            id:1,
            img:require('../assets2/ycherry.png'),
            name:'Yellow Cherry Tomatoes 250g'
        },
        {   id:2,
            img:require('../assets2/ycherry.png'),
            name:'Yellow Cherry Tomatoes 250g'
        },
        {  
            id:3,
            img:require('../assets2/ycherry.png'),
            name:'Yellow Cherry Tomatoes 250g'
        },
        {  
            id:4,
            img:require('../assets2/ycherry.png'),
            name:'Yellow Cherry Tomatoes 250g'
        },
    ]
  return (
    <View style={styles.rcb}>
        <View style={styles.mi}>
          <Icon name='left' size={20} style={styles.nbk} color={'#000000'} onPress={()=>props.navigation.goBack()} />
          <Text style={styles.srh}>Vegetables</Text>
        </View>
        <View style={styles.dc}>
            <Image source={{uri:"https://boxaioapi.sblsol.com/api/image/"+item.imgUrl}} style={styles.img}/>
        </View>
        <View style={styles.cont}>
            <View style={styles.cont3}>
                <Text style={styles.t0}>{item.name}</Text>
                <Icon2 name='bookmark' size={25} color={'#000000'}/>
            </View>
            <View style={styles.cont2}>
                <Text style={styles.t1}>RS.{(item.price).toPrecision(4)}</Text>
                <Text style={[styles.t2,{textDecorationLine:'line-through',}]}>RS.{(item.mrp).toPrecision(4)}</Text>
                <Text style={[styles.t2,{left:-7,}]}>/kg</Text>
            </View>
            <View style={styles.rate}>
                <Text style={[styles.r1,{color:'#000000'}]}>4.5</Text>
                <View style={styles.cont4}>
                    <Icon3 name='star-sharp' size={16} color={'#FFC107'}/>
                    <Icon3 name='star-sharp' size={16} color={'#FFC107'}/>
                    <Icon3 name='star-sharp' size={16} color={'#FFC107'}/>
                    <Icon3 name='star-sharp' size={16} color={'#FFC107'}/>
                    <Icon3 name='star-half-sharp' size={16} color={'#FFC107'}/>
                </View>
                <Text style={[styles.r1,{color:'#868889'}]}>(89 reviews)</Text>
            </View>
            <View style={styles.pbks} >
                <View style={styles.rr}>
                    <TouchableOpacity style={styles.lsg} onPress={()=>(dd==1?null:setDd(dd-1))}>
                       <Icon4 name="minus" size={15} color={"#53B175"}/>
                    </TouchableOpacity>
                        <Text style={styles.gt}>{dd}</Text>
                    <TouchableOpacity style={styles.lsg} onPress={()=>(setDd(dd+1))}>
                        <Icon4 name="plus" size={15} color={"#53B175"}/>
                    </TouchableOpacity>
                </View>
                <TouchableOpacity style={styles.csk}>
                   <Text style={styles.ben}>Add to cart</Text>     
                </TouchableOpacity>
            </View>
            <View style={[styles.xy,{top:25}]}>
                <Text style={styles.pd}>Product description</Text>
                <Icon name='right' size={15} color={'#000000'}  />
            </View>
            <View style={[styles.xy,{top:7}]}>
                <Text style={styles.sp}>Similar products</Text>
                <Text style={styles.sa}>See all</Text>
            </View>
        </View>
        <FlatList 
             data={data}
            renderItem={({ item }) => (
                    <View style={{marginHorizontal:7,flexDirection:'column',marginRight:7}}>
                    <Frame3 item={item} />
                    </View>  
            )}
            horizontal
            showsHorizontalScrollIndicator={false}
            bounces={true}
            style={{top: 220,paddingLeft:7}} 
          />
          <TouchableOpacity style={styles.kkr}>
            <View style={{flexDirection:'row',gap:12}}>
                <Icon name='shoppingcart' size={25} color={"#FFFFFF"}/>
                <Text style={styles.kk1}>Shopping cart</Text>
            </View>
            <View style={{width:84,height:30}}>
                <Text style={styles.kk}>RS.{(tt).toPrecision(4)}</Text>
                <Text style={styles.kk2}>plus delivery fee</Text>
            </View>
          </TouchableOpacity>
    </View>
  )
}

export default Details
