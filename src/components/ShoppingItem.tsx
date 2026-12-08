import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { useDispatch } from "react-redux";
import { deleteItem, toggleItem, editItem } from "../store/shoppingSlice";
import type { ShoppingItemType } from "../types";
import type { AppDispatch } from "../store";
import Toast from "react-native-toast-message";
import { validateItem } from "@/lib/validate";

// Define the props this component receives
interface Props {
  item: ShoppingItemType;
}

// Create the ShoppingItem component
export default function ShoppingItem({ item }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(item.name);
  const [editQty, setEditQty] = useState(item.quantity);
  const [editError, setEditError] = useState("");

  const handleSave = () => {
    // check the new values before saving 
    const problem = validateItem(editName, editQty);
    if (problem) {
         setEditError(problem);
         Toast.show({ type: "error", text1: "Oops!", text2: problem });
         return;
    }
        
    // Send the updated item details to Redux
    dispatch(
      editItem({
        id: item.id,
        name: editName,
        quantity: editQty.trim() || "1",
      }),
    );
    
    Toast.show({ type: "success", text1: "Updated", text2: editName.trim() });
    setEditError("");
    setIsEditing(false);
  };

  // Display the shopping item
  return (
    <View className="flex-row items-center bg-white mx-3 mb-3 p-4 rounded-xl border border-gray-200">
      {/* Checkbox: marks an item as purchased or not purchased */}
      <Pressable onPress={() => dispatch(toggleItem(item.id))} className="mr-3">
        <Text className="text-2xl">{item.purchased ? "☑" : "☐"}</Text>
      </Pressable>

      {/* Show input fields when the user is editing an item */}
      {isEditing ? (
       <View className="flex-1">
        <View className="flex-row items-center gap-2">
      <TextInput
        className={`flex-1 border rounded-lg px-2 py-2 text-sm ${
          editError ? "border-red-500" : "border-gray-300"
        }`}
        value={editName}
        onChangeText={(text) => {
          setEditName(text);
          if (editError) setEditError("");
        }}
        placeholder="Item name"
      />

      <TextInput
        className="w-14 border border-gray-300 rounded-lg px-2 py-2 text-sm text-center"
        value={editQty}
        onChangeText={(text) => {
          setEditQty(text);
          if (editError) setEditError("");
        }}
        keyboardType="numeric"
        placeholder="Qty" />

      <Pressable
        onPress={handleSave}
        className="bg-blue-500 px-3 py-2 rounded-lg">
        <Text className="text-white font-semibold text-xs">Save</Text>
      </Pressable>

      <Pressable
        onPress={() => {
          setEditError("");
          setIsEditing(false);
        }}
        className="bg-gray-400 px-3 py-2 rounded-lg">
        <Text className="text-white font-semibold text-xs">Cancel</Text>
      </Pressable>
    </View>

    {/* Show the error under the inputs only when there is one */}
    {editError ? (
      <Text className="text-red-500 text-xs mt-1">{editError}</Text>
       ) : null}
        </View>
            ) : (
        // Display the item details when not editing
        <View className="flex-1">
          {/* Item name and quantity */}
          <Text
            className={`text-base font-semibold ${
              item.purchased ? "line-through text-gray-400" : "text-gray-800"
            }`}>
            {item.name}{" "}
          </Text>
          {/* Display the quantity underneath the item name */}
          <Text className="text-sm text-gray-500 mt-1">
            {" "}
            Quantity: {item.quantity}{" "}
          </Text>{" "}
        </View>
      )}

      {/* Show Edit and Delete buttons only when not editing */}
      {!isEditing ? (
        <View className="flex-row items-center gap-2">
          <Pressable
            onPress={() => {
              setEditName(item.name);
              setEditQty(item.quantity);
              setEditError("");
              setIsEditing(true);
            }}
            className="bg-blue-500 px-3 py-2 rounded-lg">
            <Text className="text-white font-semibold text-xs">Edit</Text>
          </Pressable>

          <Pressable
            onPress={() => {
                dispatch(deleteItem(item.id));
                Toast.show({ type: "info", text1: "Deleted", text2: item.name });
             }}
            className="bg-red-500 px-3 py-2 rounded-lg">
            <Text className="text-white font-semibold text-xs">Delete</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}
