import React, { useState } from 'react';
/*import Counter from './components/Counter';*/
import './styles/App.css';
import PostItem from './components/PostItem.jsx';
import PostList from './components/PostList.jsx';
import MyButton from './components/UI/button/MyButton.jsx';
import MyInput from './components/UI/input/MyInput.jsx';
import PostForm from './components/PostForm.jsx';

function App() {
    const [posts, setPosts] = useState([
        { id: 1, title: 'Javascript', body: 'Description' },
        { id: 2, title: 'Javascript 2', body: 'Description' },
        { id: 3, title: 'Javascript 3', body: 'Description' },
    ]);

    const f = (post) => {
        setPosts([...posts, post]);
    };

    return (
        <div className="App">
            <PostForm onPostAdd={f} />
            <PostList posts={posts} title="Посты про JS" />
        </div>
    );
}

export default App;
