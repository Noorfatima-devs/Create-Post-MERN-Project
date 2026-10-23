import { useState, useEffect } from "react" //useEffects help us that our api can't be called infinite times and it will be called only once when the page is loaded
import React from 'react'
import axios from 'axios'

const feed = () => {
    const [posts, setPosts] = useState([
        // {
        //     _id: 1,
        //     image: 'https://images.unsplash.com/photo-1626808642875-0aa545482dfb?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
        //     caption: 'This is a beautiful sunset!',
        // } dummy data for testing
    ])

    useEffect(()=>{
       axios.get('http://localhost:3000/posts')
       .then((res)=>{
       
        setPosts(res.data.posts)
       })
    },[])
  return (
    <section  className= 'feed'> 
   
    {
        posts.length > 0 ? (
            posts.map((post) => (
                <div key={post._id} className='post-card'>
                    <img src={post.image} alt={post.Caption} />
                    <p>{post.Caption}</p>
                </div>
            ))
        ) : (
            <p>No posts available.</p>
        )
    }

    </section>
  )
}

export default feed