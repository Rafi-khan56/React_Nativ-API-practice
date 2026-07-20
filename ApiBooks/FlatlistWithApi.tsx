import { StyleSheet, Text, View, FlatList, Button, Image } from 'react-native'
import React, { useState } from 'react'
import axios from 'axios';

const FlatlistWithApi = () => {
    const [booklist , setBooklist] =useState([]);
    const UrlEndPoint = "https://6a565e5fb17de7bebbde330b.mockapi.io/ApiProject";
    const getBookApi = async ()=>{
        const response = await axios.get(UrlEndPoint);
        console.log(JSON.stringify(response.data,null))
        setBooklist(response.data)
    }
    console.log("===========================")
    console.log(booklist)
    console.log("===========================")

  return (
     <View style={styles.container}>
        <Button title="Get list book" onPress={getBookApi} color="#6200EE" />
      <FlatList
      data={booklist}
      keyExtractor={(item) => (item.id)}
      renderItem={({ item }) => (
        <View >
            <Text>{item.Price}</Text>
            <Text>{item.Email}</Text>
            <Text>{item.name}</Text>
           <Image source={{ uri: item.cover }} style={{width:200 , height: 120}}/>
        </View>
      )}
    />
      <Text>FlatlistWithApi</Text>
    </View>
  )
}

export default FlatlistWithApi

const styles = StyleSheet.create({
  container:{
    justifyContent:"center",
    alignItems:"center",
     marginTop:220
  }
})