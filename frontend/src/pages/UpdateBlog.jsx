import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useRef, useState } from 'react'
import JoditEditor from 'jodit-react';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '@/redux/authSlice'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import { setBlog } from '@/redux/blogSlice'

const UpdateBlog = () => {

    const editor = useRef(null)
    const navigate = useNavigate()
    const params = useParams()
    const id = params.blogId
    const [publish, setPublish] = useState(false)
    const {blog, loading} = useSelector(state => state.blog)
    const selectBlog = blog.find(blog => blog._id === id)
    const dispatch = useDispatch()

    const [content, setContent] = useState(selectBlog.description)
    const [blogData, setBlogData] = useState({
          title: selectBlog?.title,
          subtitle: selectBlog?.subtitle,
          description: content,
          category: selectBlog?.category
    })
    const [previewThumbnail, setPreviewThumbnail] = useState(selectBlog?.thumbnail)

    const handleChange = (e)=>{
         const {name, value} = e.target 
         setBlogData((prev) => ({
            ...prev,
            [name]: value,
         }))
    }

    const selectCategory = (value)=>{
        setBlogData({...blogData, category: value})
    }

    const selectThumbnail = (e)=>{
        const file = e.target.files?.[0]
        if(file){
            setBlogData({...blogData, thumbnail: file})
            const fileReader = new FileReader()
            fileReader.onloadend = ()=> setPreviewThumbnail(fileReader.result)
            fileReader.readAsDataURL(file)
        }
    }

    const updateBlogHandler = async()=>{
        const formData = new FormData()
        formData.append("title", blogData.title)
        formData.append("subtitle", blogData.subtitle)
        formData.append("description", content)
        formData.append("category", blogData.category)
        formData.append("file", blogData.thumbnail)

        try {
            dispatch(setLoading(true))
            const res = await axios.put(`https://mern-blog-app-jku8.onrender.com/api/v1/blog/${id}` , formData , {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                withCredentials: true,
            })
            if(res.data.success){
                toast.success(res.data.message)
                console.log(blogData)
            }
        } catch (error) {
            console.log(error)
        }finally{
            dispatch(setLoading(false))
        }
    }

    const togglePublishUnpublish = async()=>{
        try {
           const res = await axios.patch(`https://mern-blog-app-jku8.onrender.com/api/v1/blog/${id}`, {
                withCredentials: true,
           }) 
           if(res.data.message){
              setPublish(!publish)
              toast.success(res.data.message)
              navigate("/dashboard/your-blog")
           }else{
              toast.error("Failed to update")
           }
        } catch (error) {
            console.log(error)
        }
    }

    const deleteBlog = async()=>{
        try {
            const res = await axios.delete(`https://mern-blog-app-jku8.onrender.com/api/v1/blog/delete/${id}` , {withCredentials: true})
            if(res.data.success){
                const updatedBlogData = blog.filter((item)=> item?._id !== id)
                dispatch(setBlog(updatedBlogData))
                toast.success(res.data.message)
                navigate("/dashboard/your-blog")
            }
        } catch (error) {
            console.log(error)
            toast.error("Something went wrong")
        }
    }

    return (
        <div className="pt-15 md:ml-[308px] min-h-screen px-3 pb-10">
            <div className="max-w-5xl mx-auto mt-8">
                <Card className="w-full bg-white dark:bg-gray-800 p-5  -space-y-3">
                    <h1 className='text-4xl font-bold'>Basic Blog Information</h1>
                    <p>Make changes to your blog here. Click publish when you are done.</p>
                    <div className="space-x-2">
                        <Button onClick={()=> togglePublishUnpublish(selectBlog.isPublished ? "false" : "true")}>
                            {
                                selectBlog?.isPublished ? "UnPublish" : "Publish"
                            }
                        </Button>
                        <Button onClick={deleteBlog} variant="destructive">Remove blog</Button>
                    </div>
                    <div className="pt-8">
                        <Label className="mb-2">Title</Label>
                        <Input value={blogData.title} onChange={handleChange} type="text" placeholder="Enter a title" name="title" className="dark:border-gray-300" />
                    </div>
                    <div className="">
                        <Label className="mb-2">Subtitle</Label>
                        <Input value={blogData.subtitle} onChange={handleChange} type="text" placeholder="Enter a subtitle" name="subtitle" className="dark:border-gray-300" />
                    </div>
                    <div className="">
                        <Label className="mb-2">Description</Label>
                        <JoditEditor
                            ref={editor}
                            className='jodit_toolbar'
                            value={blogData.description}
                            onChange={newContent => setContent(newContent)}
                        />
                    </div>
                    <div>
                        <Label className="mb-2">Category</Label>
                        <Select onValueChange={selectCategory} className="dark:border-gray-300" >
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
                    <div>
                        <Label className="mb-2">Thumbnail</Label>
                        <Input
                         type="file"
                         id="file"
                         onChange={selectThumbnail}
                         accept="image/*"
                         className="w-fit dark:border-gray-300"
                         />
                         {
                            previewThumbnail && (
                                <img src={previewThumbnail} className='w-64 my-2 object-contain' alt="Blog Thumbnail" />
                            )
                         }
                    </div>
                    <div className="flex gap-3">
                         <Button onClick={()=> navigate(-1)} variant="outline">Back</Button>
                         <Button onClick={updateBlogHandler}>
                            {
                                loading ? <><Loader2 className='mr-2 h-4 w-4 animate-spin' />Please wait</> : "Save"
                            }
                         </Button>
                    </div>
                </Card>
            </div>
        </div>
    )
}

export default UpdateBlog
