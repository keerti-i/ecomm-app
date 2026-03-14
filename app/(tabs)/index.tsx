import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { useState } from "react";

const products = [
  { id: "1", name: "Shoes", price: 2000 },
  { id: "2", name: "T-Shirt", price: 1000 },
  { id: "3", name: "Watch", price: 5000 },
  { id: "4", name: "Bag", price: 3000 },
];

export default function HomeScreen() {

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  function addToCart(product){
    setCart([...cart, product]);
  }

  function addToWishlist(product){
    setWishlist([...wishlist, product]);
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(
          <View style={styles.product}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>₹{item.price}</Text>

            <Button title="Add to Cart" onPress={()=>addToCart(item)} />
            <Button title="Wishlist" onPress={()=>addToWishlist(item)} />

          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20},
  product:{borderWidth:1,padding:15,marginBottom:15},
  name:{fontSize:18,fontWeight:"bold"}
});