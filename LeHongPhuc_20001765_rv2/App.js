import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import ProductListScreen from "./screens/ProductListScreen";
import AddProductScreen from "./screens/AddProductScreen";
import EditProductScreen from "./screens/EditProductScreen"; 

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="DANH SÁCH SẢN PHẨM" component={ProductListScreen} />
        <Stack.Screen name="THÊM SẢN PHẨM MỚI" component={AddProductScreen} />
        <Stack.Screen name="SỬA SẢN PHẨM" component={EditProductScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
