import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, SafeAreaView } from 'react-native';
import axios from 'axios';
import ProductItem, { ProductData } from '@/components/ProductItem';

const HomeScreen = () => {
  const [products, setProducts] = useState<ProductData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const getRecommendedProducts = async () => {
    try {
      const { data } = await axios.get('https://dummyjson.com/products?limit=10');
      setProducts(data.products);
    } catch (error) {
      console.log('Error home products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRecommendedProducts();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.welcomeBox}>
        <Text style={styles.welcomeTitle}>Toko Online</Text>
        <Text style={styles.welcomeSubtitle}>Temukan berbagai macam produk menarik di sini!</Text>
      </View>

      <Text style={styles.sectionTitle}>Produk Rekomendasi</Text>

      {loading ? (
        <ActivityIndicator size="small" color="#ccd81dff" />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ProductItem
              id={item.id}
              title={item.title}
              price={item.price}
              thumbnail={item.thumbnail}
              category={item.category}
            />
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  welcomeBox: {
    backgroundColor: '#1d7ed8ff',
    padding: 24,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#dbeafe',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0f172a',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  listContent: {
    paddingHorizontal: 16,
  },
});