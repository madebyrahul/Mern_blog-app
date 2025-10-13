import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Card } from '@/components/ui/card'
import React, { useState } from 'react'
import userLogo from "../assets/user.jpg"
import { Link } from 'react-router-dom'
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useDispatch, useSelector } from 'react-redux'
import { setLoading, setUser } from '@/redux/authSlice'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'
import TotalProperty from '@/components/TotalProperty'


const Profile = () => {

  const { user, loading } = useSelector(state => state.auth)
  const dispatch = useDispatch()
  const [open, setOpen] = useState(false)

  const [input, setInput] = useState({
    firstName: user?.firstName,
    lastName: user?.lastName,
    occupation: user?.occupation,
    bio: user?.bio,
    facebook: user?.facebook,
    linkedin: user?.linkedin,
    github: user?.github,
    instagram: user?.instagram,
    file: user?.photoUrl,
  })

  const changeEventHandler = (e) => {
    const { name, value } = e.target
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const changefileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] })
  }

  const submitHandler = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append("firstName", input.firstName)
    formData.append("lastName", input.lastName)
    formData.append("bio", input.bio)
    formData.append("occupation", input.occupation)
    formData.append("facebook", input.facebook)
    formData.append("linkedin", input.linkedin)
    formData.append("github", input.github)
    formData.append("instagram", input.instagram)
    if (input?.file) {
      formData.append("file", input?.file)
    }

    console.log(input)
    try {
      dispatch(setLoading(true))
      const res = await axios.put(`https://mern-blog-app-jku8.onrender.com/api/v1/user/profile/update`, formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        },
        withCredentials: true,
      })
      if (res.data.success) {
        setOpen(false)
        toast.success(res.data.message)
        dispatch(setUser(res.data.user))
      }
    } catch (error) {
      console.log(error)
    } finally {
      dispatch(setLoading(false))
    }
  }

  return (
    <div className='pt-20 md:ml-[308px] min-h-screen '>

      <div className="max-w-5xl mx-auto mt-3">
        <Card className="flex flex-col md:flex-row gap-10 p-6 md:p-10 dark:bg-gray-800 mx-4 md:mx-0">
          {/* image section  */}
          <div className="flex flex-col items-center justify-center md:w-[400px]">
            <Avatar className="w-40 h-40 border-2">
              <AvatarImage className="object-contain" src={user.photoUrl || userLogo} />
            </Avatar>
            <h1 className="text-center font-semibold text-xl text-gray-700 dark:text-gray-300 my-3 ">
              {user.occupation || "Mern Stack Developer"}
            </h1>
            <div className="flex gap-4 items-center">
              <Link><FaFacebook className='w-6 h-6 text-gray-800 dark:text-gray-300' /></Link>
              <Link><FaGithub className='w-6 h-6 text-gray-800 dark:text-gray-300' /></Link>
              <Link><FaLinkedin className='w-6 h-6 text-gray-800 dark:text-gray-300' /></Link>
              <Link><FaInstagram className='w-6 h-6 text-gray-800 dark:text-gray-300' /></Link>
            </div>
          </div>

          {/* info section  */}
          <div>
            <h1 className="text-center font-bold md:text-start text-4xl mb-7">
              Welcome {user.firstName || "User"} !
            </h1>
            <p><span className='font-semibold'>Email : </span>{user.email}</p>
            <div className="flex flex-col gap-2 items-start justify-start my-5">
              <Label>About Me</Label>
              <p className="border dark:border-gray-600 p-6 rounded-lg">
                {user.bio || "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nostrum et nemo ipsum nesciunt sequi quibusdam. Dolor eaque qui tenetur sequi."}
              </p>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
              <form>

                <Button type="button" onClick={() => setOpen(true)}>Edit Profile</Button>

                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle className="text-center">Edit profile</DialogTitle>
                    <DialogDescription className="text-center">
                      Make changes to your profile here and then click on save changes
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4">

                    <div className="flex gap-2">
                      <div className="grid gap-3">
                        <Label htmlFor="name-1">First Name</Label>
                        <Input value={input.firstName} onChange={changeEventHandler} id="name" name="firstName" placeholder="first name" type="text" className="text-gray-500" />
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="username-1">Last Name</Label>
                        <Input value={input.lastName} onChange={changeEventHandler} id="name" name="lastName" placeholder="last name" type="text" className="text-gray-500" />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <div className="grid gap-3">
                        <Label htmlFor="name-1">Facebook</Label>
                        <Input value={input.facebook} onChange={changeEventHandler} id="facebook" name="facebook" placeholder="Enter a URL" type="text" className="text-gray-500" />
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="username-1">Instagram</Label>
                        <Input value={input.instagram} onChange={changeEventHandler} id="instagram" name="instagram" placeholder="Enter a URL" type="text" className="text-gray-500" />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <div className="grid gap-3">
                        <Label htmlFor="name-1">LinkedIn</Label>
                        <Input value={input.linkedin} onChange={changeEventHandler} id="linkedin" name="linkedin" placeholder="Enter a URL" type="text" className="text-gray-500" />
                      </div>
                      <div className="grid gap-3">
                        <Label htmlFor="username-1">Github</Label>
                        <Input value={input.github} onChange={changeEventHandler} id="github" name="github" placeholder="Enter a URL" type="text" className="text-gray-500" />
                      </div>
                    </div>

                    <div>
                      <Label className="text-right mb-2">Description</Label>
                      <Textarea
                        value={input.bio}
                        onChange={changeEventHandler}
                        id="bio"
                        name="bio"
                        placeholder="Enter a description"
                        className="text-gray-500"
                      />
                    </div>

                    <div>
                      <Label className="text-right mb-2">Picture</Label>
                      <Input
                        onChange={changefileHandler}
                        id="file"
                        type="file"
                        accept="image/*"
                        className="w-[277px]"
                      />
                    </div>

                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button onClick={submitHandler} type="submit">
                      {
                        loading ? (
                          <>
                            <Loader2 className='mr-2 w-4 h-4 animate-spin' />
                            Please wait...
                          </>
                        ) : "Save changes"
                      }
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </form>
            </Dialog>
          </div>

        </Card>
      </div>
        <TotalProperty />
    </div>
  )
}

export default Profile
