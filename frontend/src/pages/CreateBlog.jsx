import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { setBlog } from '@/redux/blogSlice'
import toast from 'react-hot-toast'
import { setLoading } from '@/redux/authSlice'
import { Loader2 } from 'lucide-react'

const CreateBlog = () => {

  const [title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {blog, loading} = useSelector(state=> state.blog)

  const getSelectedCategory = (value)=>{
       setCategory(value)
  }

  const createBlogHandler = async()=>{
        try {
          dispatch(setLoading(true))
          const res = await axios.post(`https://mern-blog-app-jku8.onrender.com/api/v1/blog/`, {title, category}, {
               headers: {
                 "Content-Type": "application/json",
               },
               withCredentials: true,
          })

          if(res.data.success){
             if(!blog){
                dispatch(setBlog([res.data.blog]))
                navigate(`/dashboard/write-blog/${res.data.blog._id}`)
                toast.success(res.data.message)
             }
             dispatch(setBlog([...blog, res.data.blog]))
             navigate(`/dashboard/write-blog/${res.data.blog._id}`)
             toast.success(res.data.message)
          }else{
            toast.error("Something went wrong...")
          }

        } catch (error) {
          console.log(error)
        }finally{
          dispatch(setLoading(false))
        }
  }

  return (
    <div className="pt-23 md:ml-[308px] min-h-screen p-4 md:pr-20">
      <Card className="p-4 md:p-10 dark:bg-gray-800 -space-y-6">
        <h1 className="text-2xl font-bold">Let's create Blog</h1>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Fuga, hic totam! Excepturi laborum dolore odio dignissimos est inventore fugiat rerum.</p>

        <div className="mt-10">
          <div className="">
            <Label>Title</Label>
            <Input value={title} onChange={(e)=> setTitle(e.target.value)} type="text" placeholder="Your blog name" className="bg-white dark:bg-gray-700 mt-2" />
          </div>

          <div className="mt-4 mb-5">
            <Label className="mb-2">Category</Label>

            <Select onValueChange={getSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a category" /> 
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Category</SelectLabel>
                  <SelectItem value="Web Development">Web Development</SelectItem>
                  <SelectItem value="Digital Marketing">Digital Marketing</SelectItem>
                  <SelectItem value="Photography">Photography</SelectItem>
                  <SelectItem value="Blogging">Blogging</SelectItem>
                  <SelectItem value="Cooking">Cooking</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

          </div>

          <div className="flex gap-2">
            <Button disabled={loading} onClick={createBlogHandler}>
               {
                loading ? <><Loader2 className='mr-1 h-4 w-4 animate-spin'/>Please wait</> : "Create"
               }
            </Button>
          </div>

        </div>

      </Card>
    </div>
  )
}

export default CreateBlog
