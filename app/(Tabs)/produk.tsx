import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import axios from 'axios';
import CategoryItem from '@/components/CategoryItem';
import ProductItem, { ProductData } from '@/components/ProductItem';

const ProdukScreen = () => {
  // State untuk menyimpan data produk dan kategori (Langkah Kerja #1)
  const [products, setProducts] = useState<ProductData[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(''); // String kosong berarti 'Semua'
  const [loading, setLoading] = useState<boolean>(true);

  // Fungsi untuk mengambil daftar kategori dari API
  const getCategories = async () => {
    try {
      const { data } = await axios.get('https://dummyjson.com/products/category-list');
      setCategories(['Semua', ...data.slice(0, 6)]); // Kita ambil 6 kategori teratas untuk contoh
    } catch (error) {
      console.log('Error categories:', error);
      setCategories(['Semua', 'beauty', 'fragrances', 'furniture', 'groceries']);
    }
  };

  // Fungsi untuk mengambil data produk dari API berdasarkan kategori terpilih (Kebutuhan Teknis)
  const getProducts = async (categoryName: string) => {
    setLoading(true);
    try {
      let url = 'https://dummyjson.com/products?limit=10';
      
      // Jika kategori dipilih (bukan 'Semua' atau kosong), ubah endpoint-nya (Kebutuhan Teknis)
      if (categoryName && categoryName !== 'Semua') {
        url = `https://dummyjson.com/products/category/${categoryName}`;
      }

      const { data } = await axios.get(url);
      setProducts(data.products);
    } catch (error) {
      console.log('Error products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Efek samping pertama kali render untuk mengambil kategori
  useEffect(() => {
    getCategories();
  }, []);

  // Efek samping re-render setiap kali state kategori berubah (Langkah Kerja #4)
  useEffect(() => {
    getProducts(selectedCategory);
  }, [selectedCategory]);

  // Fungsi handler untuk memperbarui state kategori saat diklik (Langkah Kerja #1 & #3)
  const handleChangeCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Katalog Produk</Text>

      {/* Daftar Kategori Horizontal di bagian atas */}
      <View style={styles.categoryWrapper}>
        <FlatList
          data={categories}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <CategoryItem
              name={item}
              isActive={selectedCategory === item || (item === 'Semua' && selectedCategory === '')}
              onPress={() => handleChangeCategory(item === 'Semua' ? '' : item)}
            />
          )}
        />
      </View>

      {/* Daftar Produk Vertikal di bagian bawah */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1d4ed8" />
          <Text style={{ marginTop: 8 }}>Memuat produk...</Text>
        </View>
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

export default ProdukScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0f172a',
    padding: 16,
  },
  categoryWrapper: {
    paddingBottom: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  listContent: {
    padding: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
