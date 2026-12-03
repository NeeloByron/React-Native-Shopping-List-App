import React, { useState } from 'react';
import { View, TextInput, Text, Pressable } from 'react-native';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/shoppingSlice';
import { AppDispatch } from '../store';

export default function AddItem() {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch<AppDispatch>();

  const handleAdd = () => {
    if (!name.trim()) {
      setError('Item name cannot be empty');
      return;
    }
    dispatch(addItem({ name, quantity }));
    setName('');
    setQuantity('');
    setError('');
  };

  return (
    <View className="p-4 bg-white mb-2 shadow-sm rounded-lg mx-2 mt-2">
      <TextInput
            className="border-b border-gray-300 mb-3 p-2 text-base"
            placeholder="Item Name"
            value={name}
            onChangeText={setName} />

      <TextInput
            className="border-b border-gray-300 mb-3 p-2 text-base"
            placeholder="Quantity (optional)"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric" />

      {error ? <Text className="text-red-500 mb-2">{error}</Text> : null}
        <Pressable className="bg-green-500 p-3 rounded-lg items-center" onPress={handleAdd}>
          <Text className="text-white font-bold text-base">Add Item</Text>
       </Pressable>
    </View>
  );
}