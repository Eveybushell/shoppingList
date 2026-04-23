import {useImmer} from "use-immer";
import { useState } from "react";

export default function ShoppingListWithImmer () {

    const [shoppingList, setShoppingList] = useImmer([]);
    const [listItem, setListItem] = useState({
        id: "",
        name: "",
        quantity: "",
        details: {category: "", notes: ""}
    });
    const [newNotes, setNewNotes] = useState("");

    const addListItem = () => {
        const newItem = {...listItem, id: Date.now()};
        setShoppingList(draft => {
            draft.push(newItem);
        })
        setListItem({ id: "",
        name: "",
        quantity: "",
        details: {category: "", notes: ""}});
    }

    const updateItem = (id, updatedNotes) => {
        setShoppingList(draft => {
            const item = draft.find((item) => item.id === id);
            item.details.notes = updatedNotes;
        });
    }

    const removeItem = (id) => {
        setShoppingList(draft => {
           const index = draft.findIndex((item) => item.id ===id);
           if (index !== -1) draft.splice(index, 1);
        });
    }

    return (
        <div>
            <p>Item Name</p>
            <input
                value={listItem.name}
                onChange={(e) => setListItem({...listItem, name:e.target.value})}
            />
            <p>Quantity</p>
            <input
                value={listItem.quantity}
                onChange={(e) => setListItem({...listItem, quantity:e.target.value})}
            />
            <p>Category</p>
            <input
                value={listItem.details.category}
                onChange={(e) => setListItem({...listItem,
                details: {...listItem.details, category: e.target.value}  })}
            />
            <p>Notes</p>
            <input
                value={listItem.details.notes}
                onChange={(e) => setListItem({...listItem,
                details: {...listItem.details, notes: e.target.value}  })}
            />

            <button onClick={addListItem}>Submit</button>

            <ul>
                {shoppingList.map((item) => (
                    <li key={item.id}>
                        <br/>
                        {item.name}
                        <br/>
                        {item.quantity}
                        <br/>
                        {item.details.category}
                        <br/>
                        {item.details.notes}
                        <br/>
                        <button onClick={() => removeItem(item.id)}>Remove</button>
                        <p>Update notes</p>
                        <input
                            value={newNotes}
                            onChange={(e) => setNewNotes(e.target.value)}
                        />
                        <button onClick={() => updateItem(item.id, newNotes)}>Update Notes</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
