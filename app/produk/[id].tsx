import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import axios from 'axios';
import Header from '@/components/Header';

interface ProductDetailData {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  brand: string;
  thumbnail: string;
}

const DetailProduk = () => {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<ProductDetailData | null>(null);
  const [loading, setLoading] = useState(true);

  // Fungsi mengambil detail produk dari API (Axios & Async/Await)
  const getProductDetail = async () => {
    try {
      const { data } = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.log('Error detail:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProductDetail();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1d4ed8" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Header />
        <Text style={styles.errorText}>Produk tidak ditemukan</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header dengan tombol kembali */}
      <Header />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} />
        
        <View style={styles.infoContainer}>
          <Text style={styles.brand}>{product.brand || 'No Brand'}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>Rp {(product.price * 15000).toLocaleString('id-ID')}</Text>
          <Text style={styles.categoryBadge}>Kategori: {product.category}</Text>
          
          <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

export default DetailProduk;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 14,
    color: '#64748b',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  image: {
    width: '100%',
    height: 250,
    backgroundColor: '#f8fafc',
    resizeMode: 'contain',
  },
  infoContainer: {
    padding: 20,
  },
  brand: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1d4ed8',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
    marginVertical: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  categoryBadge: {
    fontSize: 12,
    color: '#64748b',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
});
