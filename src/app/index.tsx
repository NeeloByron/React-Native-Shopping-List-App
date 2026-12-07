import { Text, View, FlatList } from "react-native";
import { useSelector } from "react-redux";
import type { RootState } from "@/store";
import AddItem from "@/components/AddItem";
import ShoppingItem from "@/components/ShoppingItem";

export default function Index() {
  const items = useSelector((state: RootState) => state.shopping.items);

  return (

        <View className="flex-1 bg-gray-100 pt-14">
          <FlatList 
                    data={items} // card its own unique name tag 
                    keyExtractor={(item) => item.id} // draw one ShoppingItem card for each card
                    renderItem={({ item }) => <ShoppingItem item={item} />} // everything above the cards: Title + Add form
                    ListHeaderComponent={
                      <View>
                         <Text className="text-2xl font-bold text-gray-900 px-5 mb-2">Shopping List App</Text>
                        <AddItem />
                      </View>
                    }
          // what to show when the shelf is empty
          ListEmptyComponent={
            <Text className="text-center text-gray-500 mt-8">Your list is empty, Add your first item!</Text>
          }
          // lets you tap Save/Delete buttons while the keyboard is open 
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: 40 }} />
        </View>
  );
}

