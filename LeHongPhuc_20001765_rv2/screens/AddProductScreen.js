import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { addProduct } from "../services/api";

export default function AddProductScreen({ navigation }) {
  const [productCode, setProductCode] = useState("");
  const [productName, setProductName] = useState("");
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const sizes = ["S", "M", "L", "XL", "XXL"];

  const handleAdd = async () => {
    if (!productCode || !productName || !price || !quantity || !size) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const newProduct = {
      productCode,
      productName,
      size,
      price,
      quantity,
    };

    try {
      await addProduct(newProduct);
      Alert.alert("Thành công", "Thêm sản phẩm thành công!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Lỗi", "Không thể thêm sản phẩm!");
      console.error(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>THÊM SẢN PHẨM MỚI</Text>
      <Text style={styles.label}>Mã Sản Phẩm:</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập Mã sản phẩm"
        value={productCode}
        onChangeText={setProductCode}
      />
      <Text style={styles.label}>Tên Sản Phẩm</Text>
      <TextInput
      
        style={styles.input}
        placeholder="Nhập Tên sản phẩm"
        value={productName}
        onChangeText={setProductName}
      />

      <Text style={styles.label}>Chọn size:</Text>
      <View style={styles.sizeRow}>
        {sizes.map((s) => (
          <TouchableOpacity
            key={s}
            style={[
              styles.sizeButton,
              size === s && styles.sizeButtonActive,
            ]}
            onPress={() => setSize(s)}
          >
            <Text
              style={[
                styles.sizeText,
                size === s && styles.sizeTextActive,
              ]}
            >
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.label}>Giá(VNĐ)</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập Giá"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <Text style={styles.label}>Số Lượng</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập Số lượng"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />

      <TouchableOpacity
        style={styles.addButton}
          onPress={handleAdd}
      >
        <Text style={styles.addText}>+  THÊM SẢN PHẨM</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20, textAlign: "center" },

  label: { fontWeight: "600", marginBottom: 5, marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },

  sizeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sizeButton: {
    flex: 1,
    backgroundColor: "#eee",
    paddingVertical: 10,
    marginHorizontal: 3,
    borderRadius: 8,
    alignItems: "center",
  },
  sizeButtonActive: {
    backgroundColor: "#007bff",
  },
  sizeText: {
    fontWeight: "600",
    color: "#333",
  },
  sizeTextActive: {
    color: "#fff",
  },

  addButton: {
    backgroundColor: "#0f9d58",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  addText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});
