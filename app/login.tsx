import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Login() {

  const router = useRouter();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  function handleLogin(){
    router.push("/notes");
  }

  return (

    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />

      <Button title="Login" onPress={handleLogin}/>

      <Button
        title="Go to Signup"
        onPress={()=>router.push("/signup")}
      />

    </View>

  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:"center",padding:20},
  title:{fontSize:26,marginBottom:20},
  input:{borderWidth:1,padding:10,marginBottom:15}
});