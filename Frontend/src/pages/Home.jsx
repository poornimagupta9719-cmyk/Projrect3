import { useState, useEffect } from "react";
import axios from "axios";
import CardItem from "./CardItem";

function Home() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [cards, setCards] = useState([]);

  const fetchCards = async () => {
    const res = await axios.get("http://localhost:5000/api/cards");
    setCards(res.data);
  };

  useEffect(() => {
    fetchCards();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !image) {
      alert("Please enter a title and choose an image.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("image", image);

    await axios.post("http://localhost:5000/api/create-card", formData);

    setTitle("");
    setImage(null);
    setPreview(null);

    fetchCards();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Create Cards
      </h1>

      {/* FORM */}
      <form 
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md flex flex-col gap-4"
      >
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded-lg"
        />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            if (!file) return;

            setImage(file);
            setPreview(URL.createObjectURL(file));
          }}
        />

        {preview && (
          <img src={preview} alt="Selected preview" className="h-40 object-cover rounded" />
        )}

        <button className="bg-blue-500 text-white py-2 rounded">
          Create
        </button>
      </form>

      {/* CARDS */}
      <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <CardItem key={card._id} card={card} fetchCards={fetchCards} />
        ))}
      </div>
    </div>
  );
}

export default Home;
