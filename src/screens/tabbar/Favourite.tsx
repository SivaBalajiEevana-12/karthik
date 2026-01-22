import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Favourite = () => {
  return (
    <View style={styles.ab}>
      <Text style={styles.bc}>Favourite</Text>
    </View>
  )
}
export default Favourite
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
