import { createContext, useState, useEffect } from "react";
// import Post from '../Post';
import {   useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import api from '../Api/Posts'
// import EditPost from '../EditPost';
import UseWindowSize from '../Hooks/UseWindowSize';
const DataContext = createContext({})

export const Dataprovider = ({ children }) => {

    const [posts, setPosts] = useState([])
    const [search, setSearch] = useState("")
    const [searchResults, setSearchResults] = useState([])
    const [postTitle, setPostTitle] = useState('')
    const [postBody, setPostBody] = useState('')
    const [editTitle, setEditTitle] = useState('')
    const [editBody, setEditBody] = useState('')
    const { width } = UseWindowSize()

    const navigate = useNavigate()

    //Api using axios and useeffect
    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get('/posts')
                setPosts(response.data)
            } catch (err) {
                if (err.response) {
                    // Not in the 200 range
                    console.log(err.response.data)
                    console.log(err.response.status)
                    console.log(err.response.headers)
                } else {
                    console.log(`Error: ${err.message}`)
                }
            }
        }

        fetchPosts()
    }, [])
    //search post
    useEffect(() => {
        const filteredresults = posts.filter((post) => (
            (post.body).toLocaleLowerCase()).includes(search.toLocaleLowerCase())
            || ((post.title).toLocaleLowerCase()).includes(search.toLocaleLowerCase()))
        setSearchResults(filteredresults.reverse());
    }, [posts, search])
    //handling new post
    const handleSubmit = async (e) => {
        e.preventDefault();
        const id = posts.length ? posts[posts.length - 1].id + 1 : 1;
        const datetime = format(new Date(), 'MMMM dd ,yyyy pp');
        const newPost = { id, title: postTitle, datetime, body: postBody };
        //CRUD using axios post
        try {
            const response = await api.post('/posts', newPost)
            const allpost = [...posts, response.data]
            setPosts(allpost);
            setPostTitle('')
            setPostBody('')
            navigate('/')

        }
        catch (err) {
            if (err.response) {
                // Not in the 200 range
                console.log(err.response.data)
                console.log(err.response.status)
                console.log(err.response.headers)
            } else {
                console.log(`Error: ${err.message}`)
            }
        }
    }
    const handleEdit = async (id) => {
        const datetime = format(new Date(), 'MMMM dd ,yyyy pp');
        const updatedPost = { id, title: editTitle, datetime, body: editBody }
        try {
            const response = await api.put(`/posts/${id}`, updatedPost)
            setPosts(posts.map((post) => post.id === id ? { ...response.data } : post));
            setEditTitle('')
            setEditBody('')
            navigate('/')
        } catch (err) {
            if (err.response) {
                // Not in the 200 range
                console.log(err.response.data)
                console.log(err.response.status)
                console.log(err.response.headers)
            } else {
                console.log(`Error: ${err.message}`)
            }
        }
    }

    const handledelete = async (id) => {
        try {
            await api.delete(`posts/${id}`)
            const postsList = posts.filter(post => post.id !== id);
            setPosts(postsList)
            navigate('/')
        } catch (err) {
            if (err.response) {
                // Not in the 200 range
                console.log(err.response.data)
                console.log(err.response.status)
                console.log(err.response.headers)
            } else {
                console.log(`Error: ${err.message}`)
            }
        }
    }

    return (
        <DataContext.Provider value={{
            width, search, setSearch,searchResults, handleSubmit, postTitle, setPostTitle,
            postBody, setPostBody, posts, handleEdit,
            editBody, setEditBody, editTitle, setEditTitle, handledelete,

        }}>
            {children}
        </DataContext.Provider>
    )
}
export default DataContext