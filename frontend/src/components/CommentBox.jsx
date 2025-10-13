import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import { LuSend } from "react-icons/lu";
import axios from 'axios'
import { setComment } from '@/redux/commentSlice'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { setBlog } from '@/redux/blogSlice'
import toast from 'react-hot-toast'
import { BsThreeDots } from 'react-icons/bs'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Edit, Trash2 } from 'lucide-react'


const CommentBox = ({ selectedBlog }) => {

    const { user } = useSelector(state => state.auth)
    const { blog } = useSelector(state => state.blog)
    const { comment } = useSelector(state => state.comment)
    const [content, setContent] = useState("")
    const [editingCommentId, setEditingCommentId] = useState(null)
    const [editedContent, setEditedContent] = useState("")
    const dispatch = useDispatch()

    const changeEventHandler = (e) => {
        const inputText = e.target.value
        if (inputText.trim()) {
            setContent(inputText)
        } else {
            setContent("")
        }
    }

    const commentHandler = async () => {
        try {
            const res = await axios.post(`https://mern-blog-app-jku8.onrender.com/api/v1/comment/${selectedBlog._id}/create`, { content }, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true,
            })
            if (res.data.success) {
                let updatedCommentData
                if (comment.length >= 1) {
                    updatedCommentData = [...comment, res.data.comment]
                } else {
                    updatedCommentData = [res.data.comment]
                }
                dispatch(setComment(updatedCommentData))

                const updatedBlogData = blog.map(blog => blog._id === selectedBlog._id ? {
                    ...blog, comments: updatedCommentData
                } : blog
                )
                dispatch(setBlog(updatedBlogData))
                toast.success(res.data.message)
                setContent("")
            }


        } catch (error) {
            console.log(error)
            toast.error("Comment not added")
        }
    }

    const deleteComment = async (commentId) => {
        try {
            const res = await axios.delete(`https://mern-blog-app-jku8.onrender.com/api/v1/comment/${commentId}/delete`, {
                withCredentials: true,
            })
            if (res.data.success) {
                const updatedCommentData = comment.filter((item) => item._id !== commentId)
                dispatch(setComment(updatedCommentData))
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error("Comment not deleted")
        }
    }

    const editCommentHandler = async (commentId) => {
        try {
            const res = await axios.put(`https://mern-blog-app-jku8.onrender.com/api/v1/comment/${commentId}/edit`, { content: editedContent }, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true,
            })
            if (res.data.success) {
                const updatedCommentData = comment.map(item => item._id === commentId ? {
                    ...item, content: editedContent
                } : item
                )
                dispatch(setComment(updatedCommentData))
                toast.success(res.data.message)
                setEditingCommentId(null)
                setEditedContent("")
            }
        } catch (error) {
            console.log(error)
            toast.error("Failed to edit the comment")
        }
    }

    const likeCommentHandler = async (commentId) => {
        try {
            const res = await axios.get(`https://mern-blog-app-jku8.onrender.com/api/v1/comment/${commentId}/like`, {
                withCredentials: true,
            })
            if (res.data.success) {
                const updatedComment = res.data.updatedComment
                const updatedCommentList = comment.map(item => item._id === commentId ? updatedComment : item)
                dispatch(setComment(updatedCommentList))
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log("Error in liking comment")
            toast.error("Something went wrong")
        }
    }

    useEffect(() => {
        const getAllCommentsOfBlog = async () => {
            try {
                const res = await axios.get(`https://mern-blog-app-jku8.onrender.com/api/v1/comment/${selectedBlog._id}/comment/all`)
                const data = res.data.comments
                dispatch(setComment(data))
            } catch (error) {
                console.log(error)
            }
        }
        getAllCommentsOfBlog()
    }, [])

    return (
        <div>
            <div className="flex gap-4 mb-4 items-center">
                <Avatar>
                    <AvatarImage src={user.photoUrl} className='object-contain' />
                    <AvatarFallback>{user.firstName.slice(0, 1)} {user.lastName.slice(0, 1)}</AvatarFallback>
                </Avatar>
                <h3 className="font-semibold">{user.firstName} {user.lastName}</h3>
            </div>
            <div className="flex gap-3">
                <Textarea
                    placeholder="Leave a comment"
                    className="bg-gray-100 dark:bg-gray-800"
                    value={content}
                    onChange={changeEventHandler}
                />
                <Button className="relative top-3" onClick={commentHandler}><LuSend /></Button>
            </div>
            {
                comment.length > 0 ? <div className="bg-gray-100 dark:bg-gray-800 mt-7 p-5 rounded-md">
                    {
                        comment.map((item, index) => {
                            return <div key={index} className="mb-4">
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-3 items-start">
                                        <Avatar>
                                            <AvatarImage src={item?.userId?.photoUrl} />
                                            <AvatarFallback>{item?.userId?.firstName.slice(0, 1)} {item?.userId?.lastName.slice(0, 1)}</AvatarFallback>
                                        </Avatar>
                                        <div className="mb-2 space-y-1 md:w-[400px]">
                                            <h1 className='font-semibold'>{item?.userId?.firstName} {item?.userId?.lastName} <span className="text-sm ml-2 font-light">yesterday</span></h1>
                                            {
                                                editingCommentId === item?._id ? (
                                                    <>
                                                        <Textarea
                                                            value={editedContent}
                                                            onChange={(e) => setEditedContent(e.target.value)}
                                                            className="mb-2 bg-gray-200 dark:bg-gray-700"
                                                        />
                                                        <div className='flex py-1 gap-2'>
                                                            <Button onClick={() => editCommentHandler(item?._id)}>Save</Button>
                                                            <Button onClick={() => setEditingCommentId(null)} variant="outline">Cancel</Button>
                                                        </div>
                                                    </>
                                                ) : <p className="">{item?.content}</p>
                                            }


                                            <div className="flex gap-5 items-center">
                                                <div className="flex gap-2 items-center">
                                                    <div onClick={()=>likeCommentHandler(item._id)} className="flex gap-1 items-center cursor-pointer">
                                                        {
                                                            item?.likes.includes(user._id) ? <FaHeart fill='red' /> : <FaRegHeart />
                                                        }
                                                        
                                                        <span>{item?.numberOfLikes}</span>
                                                    </div>
                                                </div>
                                                <p className="text-sm cursor-pointer">Reply</p>
                                            </div>
                                        </div>
                                    </div>
                                    {
                                        user._id === item?.userId?._id ? < DropdownMenu >
                                            <DropdownMenuTrigger><BsThreeDots /></DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => {
                                                    setEditingCommentId(item?._id)
                                                    setEditedContent(item?.content)
                                                }}><Edit />Edit</DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => deleteComment(item._id)} className="text-red-500"><Trash2 /> Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu> : null


                                    }
                                </div>
                            </div>
                        })
                    }
                </div> : null
            }
        </div >
    )
}

export default CommentBox
