import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { useDispatch } from "react-redux";
import { deleteItem, toggleItem, editItem } from "../store/shoppingSlice";
import type { ShoppingItemType } from "../types";
import type { AppDispatch } from "../store";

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
  const handleSave = () => {
    // Prevent the user from saving an empty item name
    if (!editName.trim()) return;

    // Send the updated item details to Redux
    dispatch(
      editItem({
        id: item.id,
        name: editName,
        quantity: editQty,
      }),
    );

    // Exit editing mode after saving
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
        <View className="flex-1 flex-row items-center gap-2">
          {/* Input for editing the item name */}
          <TextInput
            className="flex-1 border border-gray-300 rounded-lg px-2 py-2 text-sm"
            value={editName}
            onChangeText={setEditName}
            placeholder="Item name"
          />

          {/* Input for editing the item quantity */}
          <TextInput
            className="w-14 border border-gray-300 rounded-lg px-2 py-2 text-sm text-center"
            value={editQty}
            onChangeText={setEditQty}
            keyboardType="numeric"
            placeholder="Qty"
          />

          {/* Save button */}
          <Pressable
            onPress={handleSave}
            className="bg-blue-500 px-3 py-2 rounded-lg"
          >
            <Text className="text-white font-semibold text-xs"> Save </Text>
          </Pressable>

          {/* Cancel editing button */}
          <Pressable
            onPress={() => setIsEditing(false)}
            className="bg-gray-400 px-3 py-2 rounded-lg"
          >
            <Text className="text-white font-semibold text-xs">Cancel</Text>
          </Pressable>
        </View>
      ) : (
        // Display the item details when not editing
        <View className="flex-1">
          {/* Item name and quantity */}
          <Text
            className={`text-base font-semibold ${
              item.purchased ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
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
      {!isEditing && (
        <View className="flex-row items-center gap-2">
          {/* Edit button */}
          <Pressable
            onPress={() => {
              // Load the latest item details before editing
              setEditName(item.name);
              setEditQty(item.quantity);
              setIsEditing(true);
            }}
            className="bg-orange-400 px-3 py-2 rounded-lg"
          >
            <Text className="text-white font-semibold text-xs">Edit</Text>
          </Pressable>

          {/* Delete button */}
          <Pressable
            onPress={() => dispatch(deleteItem(item.id))}
            className="bg-red-500 px-3 py-2 rounded-lg"
          >
            <Text className="text-white font-semibold text-xs"> Delete </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
