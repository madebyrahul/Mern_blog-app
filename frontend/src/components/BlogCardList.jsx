import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from './ui/button'

const BlogCardList = ({ blog }) => {

    const navigate = useNavigate()

    return (
        <div className='bg-white dark:bg-gray-700 dark:border-gray-600 flex flex-col md:flex-row p-5 md:gap-7 rounded-2xl mt-6 shadow-lg border transition-all'>
            <div>
                <img src={blog.thumbnail} alt="thumbnail" className="rounded-lg w-[300px] h-[169px] hover:scale-105 transition-all object-contain" />
            </div>
            <div>
                <h2 className='text-2xl font-semibold mt-3 md:mt-1'>{blog.title}</h2>
                <h3 className='text-gray-500 mt-1'>{blog.subtitle}</h3>
                <Button className='text-sm mt-4 px-4 py-2 rounded-lg' onClick={() => navigate(`/blogs/${blog._id}`)}>
                    Read More...
                </Button>
            </div>
        </div>
    )
}

export default BlogCardList
