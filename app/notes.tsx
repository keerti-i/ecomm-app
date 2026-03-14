import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Notes(){

  const router = useRouter();

  const [note,setNote] = useState("");
  const [notes,setNotes] = useState([]);

  function addNote(){

    if(note.trim().length === 0) return;

    setNotes([...notes,{id:Math.random().toString(),text:note}]);
    setNote("");

  }

  function deleteNote(id){

    setNotes(notes.filter(n=>n.id!==id));

  }

  return(

    <View style={styles.container}>

      <Text style={styles.title}>Notes</Text>

      <TextInput
        placeholder="Write note"
        value={note}
        onChangeText={setNote}
        style={styles.input}
      />

      <Button title="Add Note" onPress={addNote}/>

      <FlatList
        data={notes}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(

          <View style={styles.note}>

            <Text>{item.text}</Text>

            <Button
              title="Delete"
              onPress={()=>deleteNote(item.id)}
            />

          </View>

        )}
      />

      <Button
        title="Profile"
        onPress={()=>router.push("/profile")}
      />

    </View>

  );

}

const styles = StyleSheet.create({
  container:{flex:1,padding:20},
  title:{fontSize:24,marginBottom:20},
  input:{borderWidth:1,padding:10,marginBottom:10},
  note:{borderWidth:1,padding:10,marginTop:10}
});