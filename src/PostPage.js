import React, { useContext } from 'react';
import {  Link, useParams } from 'react-router-dom';
import DataContext from './Context/DataContext';

const PostPage = () => {
  const {posts,handledelete}=useContext(DataContext)
  const {id}=useParams();
  const post=posts.find(post=>(post.id).toString()===id)
  return (
    <main className='PostPage'>
      <article className='post'>
        {post && 
        <>
          <h2>{post.title}</h2>
          <p className='postDate'>{post.datetime}</p>
          <p className='postBody'>{post.body}</p>
          <button
          style={{backgroundColor:"red", color:"white"}}
          onClick={()=>
          handledelete(post.id)}>
            Delete post
          </button>
          <Link to={`/edit/${post.id}`}>
          <button style={{backgroundColor:"blue",color:"white"}}>
            EditPost
          </button>
          </Link>
        </>}
        {
          ! post && 
          <>
          <h2>Post not found</h2>
          <p>Well thats disappointing</p>
          </>
        }
      </article>
    </main>
  );
};

export default PostPage;