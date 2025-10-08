import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  Platform,
  ScrollView,
} from "react-native";
import { getProducts, deleteProduct } from "../services/api";

export default function ProductListScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getProducts();
      setProducts(res?.data || []);
    } catch (err) {
      console.warn("Lỗi tải sản phẩm:", err);
      showAlert("Lỗi", "Không thể tải danh sách sản phẩm.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", fetchProducts);
    return unsubscribe;
  }, [navigation, fetchProducts]);

  const showAlert = (title, message) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n\n${message}`);
    } else {
      import("react-native").then(({ Alert }) => Alert.alert(title, message));
    }
  };

  const showConfirm = async (title, message) => {
    if (Platform.OS === "web") {
      return window.confirm(`${title}\n\n${message}`);
    } else {
      return new Promise((resolve) => {
        import("react-native").then(({ Alert }) =>
          Alert.alert(title, message, [
            { text: "Hủy", style: "cancel", onPress: () => resolve(false) },
            { text: "Xóa", style: "destructive", onPress: () => resolve(true) },
          ])
        );
      });
    }
  };

  const handleDelete = async (item) => {
    const confirm = await showConfirm(
      "Xác nhận xóa",
      `Bạn có chắc muốn xóa sản phẩm "${item.productName}" không?`
    );
    if (!confirm) return;
    try {
      await deleteProduct(item.id);
      setProducts((prev) => prev.filter((p) => p.id !== item.id));
      showAlert("Thành công", "Đã xóa sản phẩm.");
    } catch (err) {
      console.warn("Lỗi xóa sản phẩm:", err);
      showAlert("Lỗi", "Không thể xóa sản phẩm. Vui lòng thử lại.");
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.code}>{item.productCode ?? "N/A"}</Text>
        {item.size ? (
          <View style={styles.sizeTag}>
            <Text style={styles.sizeText}>Size: {item.size}</Text>
          </View>
        ) : null}
      </View>

      <Text style={styles.name}>{item.productName ?? "Không có tên"}</Text>

      <View style={styles.midRow}>
        <Text style={styles.price}>
          {item.price ? Number(item.price).toLocaleString() + " đ" : ""}
        </Text>
        <Text style={styles.quantityText}>
          Số lượng: {item.quantity ?? 0}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.edit}
          onPress={() =>
            navigation.navigate("SỬA SẢN PHẨM", { item, onGoBack: fetchProducts })
          }
        >
          <Text style={styles.btnText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.delete}
          onPress={() => handleDelete(item)}
        >
          <Text style={[styles.btnText, { color: "#fff" }]}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const ContentView =
    Platform.OS === "web" ? (
      <ScrollView
        style={styles.scrollWeb}
        contentContainerStyle={styles.listContent}
      >
        {products.length ? (
          products.map((item) => (
            <React.Fragment key={item.id}>{renderItem({ item })}</React.Fragment>
          ))
        ) : (
          !loading && (
            <Text style={styles.emptyText}>Không có sản phẩm nào.</Text>
          )
        )}
      </ScrollView>
    ) : (
      <FlatList
        data={products}
        keyExtractor={(item) => item.id?.toString() ?? Math.random().toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchProducts} />
        }
        ListEmptyComponent={
          !loading && (
            <Text style={styles.emptyText}>Không có sản phẩm nào.</Text>
          )
        }
        showsVerticalScrollIndicator={true}
      />
    );

  return (
    <View style={styles.container}>
      {ContentView}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          navigation.navigate("THÊM SẢN PHẨM MỚI", { onGoBack: fetchProducts })
        }
      >
        <Text style={styles.addText}>+ Thêm sản phẩm</Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={styles.loadingText}>Đang tải dữ liệu...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  scrollWeb: {
    height: "100vh",
    overflowY: "auto",
    scrollbarWidth: "thin",
    scrollbarColor: "#ccc transparent",
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 14,
    ...Platform.select({
      web: { boxShadow: "0 2px 10px rgba(0,0,0,0.08)" },
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: { elevation: 3 },
    }),
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  code: { color: "#3f51b5", fontWeight: "bold", fontSize: 15 },
  sizeTag: {
    backgroundColor: "#f1f1f1",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  sizeText: { fontWeight: "600", color: "#444" },
  name: { fontSize: 16, fontWeight: "600", color: "#111", marginBottom: 4 },
  midRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  price: { color: "green", fontWeight: "bold", fontSize: 16 },
  quantityText: { color: "#555", fontSize: 14 },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  edit: {
    backgroundColor: "#ffcc00",
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 6,
  },
  delete: {
    backgroundColor: "#e74c3c",
    paddingVertical: 6,
    paddingHorizontal: 18,
    borderRadius: 6,
  },
  btnText: { fontWeight: "600" },
  addButton: {
    ...Platform.select({
      web: {
        position: "fixed",
        bottom: 20,
        left: 16,
        right: 16,
      },
    }),
    backgroundColor: "#2e7d32",
    padding: 14,
    borderRadius: 8,
  },
  addText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  loading: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.7)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },
  loadingText: { marginTop: 8, color: "#333", fontWeight: "600" },
  emptyText: {
    textAlign: "center",
    color: "#666",
    marginTop: 40,
    fontSize: 15,
  },
});
