import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, StyleSheet as RNStyleSheet } from 'react-native';
import { Link } from 'expo-router';

export interface ProductData {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
}

const ProductItem: React.FC<ProductData> = ({ id, title, price, thumbnail, category }) => {
  return (
    // Link dari expo-router untuk navigasi ke halaman detail produk
    <Link href={`/produk/${id}`} asChild>
      <TouchableOpacity style={styles.card} activeOpacity={0.8}>
        <Image source={{ uri: thumbnail }} style={styles.image} />
        
        <View style={styles.info}>
          <Text style={styles.category}>{category}</Text>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
          <Text style={styles.price}>Rp {(price * 15000).toLocaleString('id-ID')}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};

export default ProductItem;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    alignItems: 'center',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 4,
    backgroundColor: '#f1f5f9',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  category: {
    fontSize: 10,
    color: '#64748b',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0f172a',
    marginVertical: 2,
  },
  price: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1d4ed8',
  },
});
