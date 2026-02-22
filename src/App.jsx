import { useState } from 'react'

function App() {

  const [posts, setPosts] = useState([
    { id: 1, title: "Introduzione a React" },
    { id: 2, title: "Cos'è uno State?" },
    { id: 3, title: "Le Props spiegate bene" }
  ]);

  const [newTitle, setNewTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newTitle.trim()) return;

    const newPost = {
      id: Date.now(),
      title: newTitle
    };

    setPosts([...posts, newPost]);
    setNewTitle("");
  };

  const handleDelete = (id) => {
    const filteredPosts = posts.filter((post) => post.id !== id);
    setPosts(filteredPosts);
  };

  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const handleUpdate = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id ? { ...post, title: editingTitle } : post
    );

    setPosts(updatedPosts);
    setEditingId(null);
    setEditingTitle("");
  };

  return (
    <div>
      <h1>Blog</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Nuovo titolo..."
        />
        <button type="submit">Aggiungi</button>
      </form>

      {posts.map((post) => (
        <li key={post.id}>
          {editingId === post.id ? (
            <>
              <input
                value={editingTitle}
                onChange={(e) => setEditingTitle(e.target.value)}
              />
              <button onClick={() => handleUpdate(post.id)}>💾</button>
            </>
          ) : (
            <>
              {post.title}
              <button onClick={() => {
                setEditingId(post.id);
                setEditingTitle(post.title);
              }}>
                ✏️
              </button>
              <button onClick={() => handleDelete(post.id)}>❌</button>
            </>
          )}
        </li>
      ))}
    </div>
  )
}

export default App
