import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Category = () => {
  return (
    <View style={styles.ab}>
      <Text style={styles.bc}>Category</Text>
    </View>
  )
}

export default Category

const styles = StyleSheet.create({
  ab:{ 
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'white',
    height:900
  },
  bc:{
    fontSize:50,
    color:"#181725"
  }
})