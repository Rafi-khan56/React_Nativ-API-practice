import { StyleSheet, Text, View, Button, Alert } from "react-native";
import React from "react";
import axios from "axios";

const DeleteData = () => {
  const UrlEngPoint = "https://6a565e5fb17de7bebbde330b.mockapi.io/ApiProject";

  const getApiBook = async () => {
    try {
      const response = await axios.get(UrlEngPoint);
      console.log(JSON.stringify(response.data, null, 3));
    } catch (error) {
        console.log(error)
    }
  }
    // Delete Function
     const DeleteApiBook = async () => {
    try {
      const response = await axios.delete(`${UrlEngPoint}/27`);
      Alert.alert("Success full")
      console.log(response);
    } catch (error) {
        console.log(error)
    }
  };
   const body = {name:"Rafi", Num:346658948, game:"football", age:23}

  const CreateBook = async()=>{
    try {
      const response = await axios.post(UrlEngPoint,body)
      Alert.alert("Book is created")
      console.log(JSON.stringify(response, null,3))
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <View>
      <Button title="Get Api" onPress={getApiBook}  />
      <Text>DeleteData</Text>
      <Button title="Delete Api"  onPress={DeleteApiBook} color="#6200EE"/>
      <Button title="Create Book"  onPress={CreateBook} color="#6200EE"/>
    </View>
  );

}
export default DeleteData;

const styles = StyleSheet.create({

})
