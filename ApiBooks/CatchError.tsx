import { StyleSheet, Text, View,Button } from 'react-native'
import React from 'react'
import axios from 'axios';

const CatchError = () => {
    const UrlEndPoint = "https://6a565e5fb17de7bebbde330b.mockapi.io/ApiProject";
  const  getCatchError = async ()=>{
      try {
      const response = await axios.get(`${UrlEndPoint}/700`);
      console.log(JSON.stringify(response.data, null, 3));
    } catch (error) {
      console.log("Error aaya hai:", error.message);
    }
  }
  return (
    <View style={{justifyContent:"center", alignItems:"center", flex:1,}}>
      <Text>cashError</Text>
       <Button title="Get list book" onPress={getCatchError} color="#6200EE" />
    </View>
  )
}

export default CatchError

const styles = StyleSheet.create({})