import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import Toast from "react-native-toast-message";
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/shoppingSlice';
import { AppDispatch } from '../store';
import { validateItem } from '@/lib/validate';

// creat the AddItem component
export default function AddItem() {
  const [name, setName] = useState(''); // stores the shopping item's name entered by the user
  const [quantity, setQuantity] = useState(''); // the quantity entered by the user
  const [error, setError] = useState(''); // stores error messages when the user enters invalid info
  const dispatch = useDispatch<AppDispatch>(); // connect this component to redux so we can send actions to the store.
  
  const handleAdd = () => {
    // asks the checker if everything is okay
    const problem = validateItem(name, quantity);
    if (problem) {
      setError(problem);
      Toast.show({ type: "error", text1: "Oops!", text2: problem }); // red toast so the user notices.
      return;
    }

    dispatch(addItem({ name, quantity }));

    // Green toast to say it worked
    Toast.show({ type: "success", text1: "Added", text2: name.trim() });

    setName("");
    setQuantity("");
    setError("");
  };

  // displays the Add Item form
  return (
    <View className="p-4 bg-background mb-2">

      {/* input field where the user enters the shopping item name */}
      <Input
             className="mb-3"
             placeholder="Item Name"
             value={name}
             onChangeText={(text) => {
              setName(text);
              if (error) setError(""); // hides the error as soon as the user starts fixing it 
             }} />

      {/* input field where the user enters the item quantity */}
      <Input
            className="mb-3"
            placeholder="Quantity"
            value={quantity}
            onChangeText={(text) => {
              setQuantity(text);
              if (error) setError("");
            }}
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