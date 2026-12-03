import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/shoppingSlice';
import { AppDispatch } from '../store';

// creat the AddItem component
export default function AddItem() {
  const [name, setName] = useState(''); // stores the shopping item's name entered by the user
  const [quantity, setQuantity] = useState(''); // the quantity entered by the user
  const [error, setError] = useState(''); // stores error messages when the user enters invalid info
  const dispatch = useDispatch<AppDispatch>(); // connect this component to redux so we can send actions to the store.
  
  // function that runs when the user presses the Add item button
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

  // displays the Add Item form
  return (
    <View className="p-4 bg-background mb-2">

      {/* input field where the user enters the shopping item name */}
      <Input
             className="mb-3"
             placeholder="Item Name"
             value={name}
             onChangeText={setName} />

      {/* input field where the user enters the item quantity */}
      <Input
            className="mb-3"
            placeholder="Quantity"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric" />

      {/* displays the error message only when an error exists */}
      {error ? <Text className="text-destructive mb-2">{error}</Text> : null}

      {/* Button that calls handleAdd when pressed */}
        <Pressable className="bg-green-500 p-3 rounded-lg items-center" onPress={handleAdd}>
          <Text className="text-white font-bold text-base">Add Item</Text>
       </Pressable>
    </View>
  );
}