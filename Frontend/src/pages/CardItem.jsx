import { useState } from "react";
import axios from "axios";

function CardItem({ card, fetchCards }) {
  const [edit, setEdit] = useState(false);
  const [newTitle, setNewTitle] = useState(card.title);

  const handleDelete = async () => {
    await axios.delete(`http://localhost:5000/api/delete-card/${card._id}`);
    fetchCards();
  };

  const handleUpdate = async () => {
    await axios.put(
      `http://localhost:5000/api/update-card/${card._id}`,
      { title: newTitle }
    );
    setEdit(false);
    fetchCards();
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <img
        src={`http://localhost:5000/uploads/${card.image}`}
        alt={card.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        {edit ? (
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="border p-2 w-full"
          />
        ) : (
          <h2 className="font-semibold">{card.title}</h2>
        )}

        <div className="flex justify-between mt-3">
          {edit ? (
            <button onClick={handleUpdate} className="bg-green-500 text-white px-2 py-1 rounded">
              Save
            </button>
          ) : (
            <button onClick={() => setEdit(true)} className="bg-yellow-500 text-white px-2 py-1 rounded">
              Edit
            </button>
          )}

          <button onClick={handleDelete} className="bg-red-500 text-white px-2 py-1 rounded">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default CardItem;
