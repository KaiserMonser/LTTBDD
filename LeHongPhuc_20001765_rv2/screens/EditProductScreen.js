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
import { updateProduct } from "../services/api";

export default function EditProductScreen({ route, navigation }) {
  const { item } = route.params;

  const [productCode, setProductCode] = useState(item.productCode);
  const [productName, setProductName] = useState(item.productName);
  const [size, setSize] = useState(item.size);
  const [price, setPrice] = useState(String(item.price));
  const [quantity, setQuantity] = useState(String(item.quantity));
  const [image, setImage] = useState(item.image);
  const [description, setDescription] = useState(item.description);

  const sizes = ["S", "M", "L", "XL", "XXL"];

  const handleUpdate = async () => {
    if (!productCode || !productName || !price || !quantity || !size) {
      Alert.alert("Lỗi", "Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const updatedProduct = {
      id: item.id,
      productCode,
      productName,
      size,
      price,
      quantity,
      image,
      description,
    };

    await updateProduct(item.id, updatedProduct);
    Alert.alert("Thành công", "Cập nhật sản phẩm thành công!");
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Sửa thông tin sản phẩm</Text>

      <TextInput
        style={styles.input}
        placeholder="Mã sản phẩm"
        value={productCode}
        onChangeText={setProductCode}
      />
      <TextInput
        style={styles.input}
        placeholder="Tên sản phẩm"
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

      <TextInput
        style={styles.input}
        placeholder="Giá"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <TextInput
        style={styles.input}
        placeholder="Số lượng"
        keyboardType="numeric"
        value={quantity}
        onChangeText={setQuantity}
      />
      <TextInput
        style={styles.input}
        placeholder="Ảnh (URL)"
        value={image}
        onChangeText={setImage}
      />
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Mô tả"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Cập nhật</Text>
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

  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
