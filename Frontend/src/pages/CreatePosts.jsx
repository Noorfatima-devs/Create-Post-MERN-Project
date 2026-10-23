import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const CreatePosts = () => {
    const navigate = useNavigate();
    //create function 
    const handleSubmit = async (e)=>{
        e.preventDefault();
        const formData = new FormData(e.target);
        axios.post('http://localhost:3000/create-post', formData)
        .then((res)=>{
            navigate('/feed')
        })
        .catch((err)=>{
            console.log(err)
            alert("error creating posts")
        })
    }
  return (
    <section className= 'create-posts'>
      <h1>Create Posts</h1>
       <form onSubmit={handleSubmit}>
        <input type="file" name="image" accept="image/*" />
        <input type="text" name="caption" required placeholder='Caption'/>
        <button type='submit'>Post</button>
        
        </form> 

    </section>
  )
}

export default CreatePosts