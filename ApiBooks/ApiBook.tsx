import { StyleSheet, Text, View,Button,} from 'react-native'

import React from 'react'
import axios from 'axios'
import { StatusBar } from 'expo-status-bar';


 const ApiBook = () => {
 const endPointApi = "https://6a565e5fb17de7bebbde330b.mockapi.io/ApiProject";
//  const getApiBook = async()=>{
//      const response = await axios.get(endPointApi);
//      console.log(JSON.stringify(response.data,null,3));
//  }
  
 const getBookById = async()=>{
  const response = await axios.get(endPointApi + "/27")
  console.log(JSON.stringify(response.data, null , 3))
 }
  return (
    
      <View style={{justifyContent:"center", alignItems:"center", flex:1}}>
        <Text>ApiBook</Text>
        {/* <Button title="Get list book" onPress={getApiBook} color="#6200EE" />  */}
        <Button title="Get list book id" onPress={getBookById} color="#6200EE" /> 
        <StatusBar style='auto' />
      </View>
    
  )
}

export default ApiBook

const styles = StyleSheet.create({
  
})