import React, { useState } from 'react'
import Header from '../Helpers/Header'
import Footer from '../Helpers/Footer'
import { useDispatch, useSelector } from 'react-redux'
import { addPost, deleteAll, deletePost } from '../Redux/postSlice'


const Posts = () => {

    const data = useSelector((state) => state.article.posts)
    const dispatch = useDispatch();

    const[formData, setFormData] = useState({title:'', description:''})
    const handleInputs = (event) =>{
        setFormData({
            ...formData,
            [event.target.name]:event.target.value
        })
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const newData = {...formData, id:Date.now() +""+ (Math.random())}
        dispatch(addPost(newData))
        setFormData({id:'',title:'', description:''})
    }

  return (
    <React.Fragment>
        <Header />
        <div className='container'>
            <div className='row '>
                <div className='col-5'>
                    <h4>Add Post</h4>
                    <form method='POST' action='' onSubmit={handleSubmit}>
                        <div className='mb-3'>
                            <label>Title</label>
                            <input type='text' name='title' className='form-control' value={formData.title} onChange={handleInputs}></input>
                        </div>
                        <div className='mb-3'>
                            <label>Description</label>
                            <textarea name='description' className='form-control' value={formData.description} onChange={handleInputs}></textarea>
                        </div>
                        <div className='mb-3'>
                            <input type='submit' className='btn btn-primary' value="Post"></input>
                        </div>
                    </form>
                </div>
                <div className='col-5'>
                    <h4>Posts</h4>
                    <button className='btn btn-danger' onClick={() => dispatch(deleteAll())}>DeleteAll</button>
                    {
                    data.length > 0 ? <div>
                        {data.map((item, index) => 
                        <div className='alert alert-info m-3' key={item.id}>
                            <h2>{item.title}</h2>
                            <p>{item.description}</p>
                            <button onClick={() => dispatch(deletePost(item.id))} className='btn btn-danger'>Delete</button>
                            
                        </div>
                        )}
                    </div>:<h4>DataNotFound</h4>
                    }
                </div>
            </div>
        </div>
        <Footer />
    </React.Fragment>
  )
}

export default Posts