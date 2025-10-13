import { setBlog } from '@/redux/blogSlice'
import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import BlogCardList from './BlogCardList'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'

const RecentBlog = () => {

    const dispatch = useDispatch()
    const { blog } = useSelector(state => state.blog)
    const navigate = useNavigate()

    useEffect(() => {
        const getAllPublishedBlogs = async () => {
            try {
                const res = await axios.get(`https://mern-blog-app-jku8.onrender.com/api/v1/blog/get-published-blogs`, { withCredentials: true })
                if (res.data.success) {
                    dispatch(setBlog(res.data.blogs))
                }
            } catch (error) {
                console.log(error)
            }
        }
        getAllPublishedBlogs()
    }, [])


    return (
        <div className='bg-gray-100 dark:bg-gray-800 pb-10'>
            <div className="max-w-6xl mx-auto flex flex-col items-center space-y-4">
                <h1 className="text-4xl font-bold pt-10">Recent Blogs</h1>
                <hr className="w-24 text-center border-2 border-red-500 rounded-full" />
            </div>
            <div className="max-w-7xl mx-auto flex justify-center md:justify-start  gap-6">
                <div>
                    <div className="mt-10 px-4 md:px-0">
                        {
                            blog?.slice(0, 4)?.map((blog, index) => {
                                return <BlogCardList key={index} blog={blog} />
                            })
                        }
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-700 hidden md:block w-[400px] p-5 rounded-md mt-10">
                    <h1 className="text-2xl font-semibold">Popular Categories</h1>
                    <div className="my-5 flex flex-wrap gap-3">
                        {
                            [
                                "Technology",
                                "Digital Marketing",
                                "Health & Fitness",
                                "Travel",
                                "Food & Recipes",
                                "Lifestyle",
                                "Personal Finance",
                                "Education",
                                "Science & Innovation",
                                "Fashion & Beauty",
                                "Parenting",
                                "Sports",
                                "Entertainment",
                                "Gaming",
                                "Photography",
                                "Art & Design",
                                "Music",
                                "Movies & TV",
                                "Automobile",
                                "Home & Garden",
                                "DIY & Crafts",
                                "Politics & Society",
                                "Pet Care"
                            ].map((item, index) => {
                                return <Badge onClick={()=> navigate(`/search?q=${item}`)} className='cursor-pointer' key={index}>{item}</Badge>
                            })
                        }
                    </div>
                    <h1 className="text-xl font-semibold">Subscribe to Newsletter</h1>
                    <p className="">Get the latest posts and updates deliverd straight to your inbox</p>
                    <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto mt-5">
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            className='flex h-10 w-full rounded-md border bg-gray-200 dark:bg-gray-800 px-3 py-2 text-sm text-gray-300'
                        />
                        <Button>Subscribe</Button>
                    </div>
                    <div className="mt-7">
                        <h2 className="text-xl font-semibold mb-3">Suggested Blogs</h2>
                        <ul className="space-y-3">
                            {
                                ["Adventure",
                                    "Local Experiences",
                                    "Architecture",
                                    "Art History",
                                    "Global Issues",].map((title,idx)=> (
                                        <li key={idx} className="text-sm dark:text-gray-100 hover:underline cursor-pointer">{title}</li>
                                    ))
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RecentBlog
