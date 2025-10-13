import { Card } from '@/components/ui/card'
import React, { useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setBlog } from '@/redux/blogSlice'
import { BsThreeDotsVertical } from "react-icons/bs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Edit, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'


const YourBlog = () => {

  const dispatch = useDispatch()
  const { blog } = useSelector(state => state.blog)
  const navigate = useNavigate()
  console.log(blog)

  const getOwnBlog = async () => {
    try {
      const res = await axios.get(`https://mern-blog-app-jku8.onrender.com/api/v1/blog/get-own-blogs`, { withCredentials: true })
      if (res.data.success) {
        dispatch(setBlog(res.data.blogs))
      }
    } catch (error) {
      console.log(error)
    }
  }

  const formatDate = (index) => {
    const date = new Date(blog[index].createdAt)
    const formattedDate = date.toLocaleDateString("en-GB")
    return formattedDate
  }

  const deleteBlog = async(id)=>{
      try {
        const res = await axios.delete(`https://mern-blog-app-jku8.onrender.com/api/v1/blog/delete/${id}`, {withCredentials: true})
        if(res.data.success){
           const updatedBlogData = blog.filter((blogItem) => blogItem._id !== id)
           dispatch(setBlog(updatedBlogData))
           toast.success(res.data.message)
        }
      } catch (error) {
        console.log(error)
        toast.error("Something went wrong")
      }
  }

  useEffect(() => {
    getOwnBlog()
  }, [blog])


  return (
    <div className="pt-15 md:ml-[308px] min-h-screen px-3 pb-10">
      <div className="max-w-5xl mx-auto mt-8 ">
        <Card className="w-full p-5 space-y-2 dark:bg-gray-800">

          <Table>
            <TableCaption>A list of your recent blogs.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="">Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className='text-center'>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {blog.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="flex gap-4 items-center">
                    <img src={item.thumbnail} className='w-20 h-20 object-contain hidden md:block rounded-md' alt="thumbnail" />
                    <h1 onClick={()=> navigate(`/blogs/${item._id}`)} className="hover:underline cursor-pointer w-[70px] md:w-[150px] overflow-hidden scroll-text">{item.title.slice(0,7)}</h1>
                  </TableCell>
                  <TableCell>{item.category.slice(0,8)}</TableCell>
                  <TableCell>{formatDate(index)}</TableCell>
                  <TableCell className='text-center'>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger><BsThreeDotsVertical /></DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={()=> navigate(`/dashboard/write-blog/${item._id}`)}><Edit/> Edit</DropdownMenuItem>
                        <DropdownMenuItem onClick={()=> deleteBlog(item._id)} className='text-red-500'><Trash2 className='text-red-500'/> Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

        </Card>
      </div>
    </div>
  )
}

export default YourBlog
