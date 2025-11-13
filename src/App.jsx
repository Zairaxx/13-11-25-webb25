import { useEffect, useState } from 'react'
import './App.css'
import Post from './components/Post'

function App() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const getPosts = async () => {
      let response = await fetch("https://jsonplaceholder.typicode.com/posts")
      let json = await response.json();
      setPosts(json);
    }


    getPosts();

  },[])
  

  return (
    <>
      <h1>Blog posts - WEBB25</h1>
      {posts.map(post => <Post key={post.id} data={post}/>)}
    </>
  )
}

export default App
