// looks at a name and quantity and returns a message if something is wrong, if everything is fine it returns an empty string
export function validateItem(name: string, quantity: string): string {
    if (!name.trim()) {
        return "Item name cannot be empty";
    }

    // quantity is allowed to be empty (we use 1 then), but if the user typed something, it must be a whole number above 0 
     if (quantity.trim() !== "" && !/^[1-9]\d*$/.test(quantity.trim())) {
        return "Quantity must be a whole number, like 1, 2 or 12";
    }

    return "";
}