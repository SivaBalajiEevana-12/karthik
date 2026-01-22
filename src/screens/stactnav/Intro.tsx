import { Image, StatusBar, StyleSheet, ScrollView, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/AntDesign';

const { width, height } = Dimensions.get('screen');
const hwd=300

export default function Intro(props:any) {
  return (
      <View style={{ backgroundColor: '#fff', height: height }}>
        <StatusBar backgroundColor={'#fff'} barStyle={'dark-content'} />
        <Image style={[styles.img]} source={require('../assets/hk.png')} />
        <View style={styles.cont}>
        <Text style={[styles.heading]}>Order your Groceries from your phone</Text>
        <Text style={[styles.descr]}>Now you can get grocery items at  your doorstep</Text>
        </View>
        <TouchableOpacity style={[styles.btn]} onPress={()=>props.navigation.navigate('Intro2')}>
          <Text style={{ textAlign: 'center' }}>
            <Icon name="arrowright" size={30} color={'#fff'} />
          </Text>
        </TouchableOpacity>
      </View>
  );
}

const styles = StyleSheet.create({
  img: {
    marginTop: 80,
    height:350,width:350,
   alignSelf:'center'
  },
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
  btn: {
    backgroundColor: '#05BC66',
    width: 61,
    height: 61,
    justifyContent: 'center',
    alignItems:'center',
    borderRadius: 30.5,
    top:250,
    alignSelf:'center',
    paddingVertical: 8,
  },
  cont:{height:134,width:309,position:'absolute',top:500,alignSelf:'center',alignContent:'center'}
});
