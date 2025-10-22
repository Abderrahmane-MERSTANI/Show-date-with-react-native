import axios from 'axios';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  
  const [dates, setDates] = useState([]);
  const newdate=()=>{
    const now = new Date(); 
    setDates([...dates,now.toString()]);
  }

  const newdateint=()=>{
    setDates([]);
  }
  
  
  return(
    <View style={styles.container}>
    <View style={{flexDirection:'row'}}>
      <Button onPress={newdate} title='Ajouter un log'/>
      <Button onPress={newdateint} title='Effacer tous'/>
    </View>
    {dates.map((arg,i)=><Text key={i}>{i+1} - {arg}</Text>)}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    width: 200,
    marginBottom: 15,
    borderRadius: 5,
  },
});