import { Card } from '@/components/ui/card'
import React, { useEffect, useState } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import axios from 'axios'
import { Eye } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Comments = () => {

  const [allComments, setAllComments] = useState([])
  const navigate = useNavigate()
  
  const getTotalComments = async()=>{
       try {
          const res = await axios.get(`https://mern-blog-app-jku8.onrender.com/api/v1/comment/my-blogs/comments`, {withCredentials: true})
          if(res.data.success){
             setAllComments(res.data.comments)
          }
       } catch (error) {
          console.log(error)
       }
  }

  useEffect(()=>{
    getTotalComments()
  },[])

  return (
    <div className='pt-15 md:ml-[308px] pb-10 min-h-screen'>
      <div className="max-w-5xl  mt-8 mx-auto">
        <Card className="w-full p-5 space-y-2 dark:bg-gray-800">
          <Table>
            <TableCaption>A list of your recent comments.</TableCaption>
            <TableHeader>
              <TableRow>
                
                <TableHead>Blog title</TableHead>
                <TableHead>Comment</TableHead>
                <TableHead>Author</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allComments.map((comment,index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{comment.postId.title.slice(0,7)}...</TableCell>
                  <TableCell>{comment.content.slice(0,15)}</TableCell>
                  <TableCell>{comment.userId.firstName}</TableCell>
                  <TableCell className="text-right flex gap-3 items-center justify-center">
                      <Eye className='cursor-pointer' onClick={()=> navigate(`/blogs/${comment.postId._id}`) } />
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

export default Comments
