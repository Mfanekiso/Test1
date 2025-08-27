import React, {useEffect, useState} from "react";
import {View, Text, FlatList, ActivityIndicator, StyleSheet} from "react-native";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function HomeScreen({ navigation}) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() =>{
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get("https:fakestoreapi.com/products");
            setProducts(response.data);
        } catch (error) {
            console.log("Error fetching products:", error);
        } finally {
            setLoading(false);
        }  
    };

    if (loading) {
        return (
            <view style={styles.loading}>
                <ActivityIndicator size="large" color="#007aff"/>
                <Text>Loading products</Text>
            </view>
        );
    }
    return(
        <Flatlist
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({item}) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate("Detail", {id: item.id})}
            />
          )}
          contentContainerStyle = {styles.container}
        />
    )
}