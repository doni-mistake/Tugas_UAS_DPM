import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

// Interface untuk mendefinisikan tipe props yang diterima dari komponen induk
interface CategoryItemProps {
  name: string;
  isActive: boolean;
  onPress: () => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ name, isActive, onPress }) => {
  return (
    // TouchableOpacity untuk mendeteksi klik (Langkah Kerja #3)
    // Menggunakan array style untuk conditional styling berdasarkan status aktif (Langkah Kerja #5)
    <TouchableOpacity
      style={[
        styles.button,
        isActive ? styles.activeButton : styles.inactiveButton
      ]}
      onPress={onPress}
    >
      <Text style={isActive ? styles.activeText : styles.inactiveText}>
        {name}
      </Text>
    </TouchableOpacity>
  );
};

export default CategoryItem;

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  activeButton: {
    backgroundColor: '#1d4ed8', // Biru tua untuk aktif
  },
  inactiveButton: {
    backgroundColor: '#dbeafe', // Biru muda untuk tidak aktif
  },
  activeText: {
    color: '#ffffff',
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  inactiveText: {
    color: '#1e40af', // Teks biru untuk tidak aktif
    textTransform: 'capitalize',
  },
});
