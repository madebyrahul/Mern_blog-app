import React, { useState } from 'react'
import auth from "../assets/auth.jpg"
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Label } from '../components/ui/label'
import { Input } from '../components/ui/input'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { setLoading } from '../redux/authSlice'

const Signup = () => {

  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()
  const {loading} = useSelector(store=> store.auth)
  const dispatch = useDispatch()

  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setUser((prev) => (
      {
        ...prev,
        [name]: value
      }
    ))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log(user)
    try {
      dispatch(setLoading(true))
      const res = await axios.post(`https://mern-blog-app-jku8.onrender.com/api/v1/user/register`, user, {
        headers: {
          "Content-Type": "application/json"
        },
        withCredentials: true,
      })

      if (res.data.success) {
        navigate("/login")
        toast.success(res.data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.response.data.message)
    }finally{
      dispatch(setLoading(false))
    }
  }

  return (
    <div className='flex min-h-screen md:pt-14 md:h-[560px]'>

      <div className="hidden md:block">
        <img className='h-[543px] object-contain' src={auth} alt="auth" />
      </div>

      <div className="flex justify-center items-center flex-1 px-4 md:px-0">
        <Card className="w-full max-w-md p-6 shadow-lg rounded-2xl dark:bg-gray-800 dark:border-gray-600">
          <CardHeader>
            <CardTitle>
              <h1 className="text-xl font-semibold text-center">Create an account</h1>
              <p className="font-serif text-sm mt-2 text-center dark:text-gray-300">Enter your details below to create an account.</p>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className='space-y-4' onSubmit={handleSubmit}>
              <div className="flex gap-3">

                <div className="">
                  <Label>First Name</Label>
                  <Input
                    type="text"
                    placeholder="first name"
                    name="firstName"
                    className="dark:border-gray-600 dark:bg-gray-900"
                    value={user.firstName}
                    onChange={handleChange}
                  />
                </div>

                <div className="">
                  <Label>Last Name</Label>
                  <Input
                    type="text"
                    placeholder="last name"
                    name="lastName"
                    className="dark:border-gray-600 dark:bg-gray-900"
                    value={user.lastName}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="john.doe@example.com"
                  name="email"
                  className="dark:border-gray-600 dark:bg-gray-900"
                  value={user.email}
                  onChange={handleChange}
                />
              </div>

              <div className='relative'>
                <Label>Password</Label>
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  name="password"
                  className="dark:border-gray-600 dark:bg-gray-900"
                  value={user.password}
                  onChange={handleChange}
                />
                <button onClick={() => setShowPassword(!showPassword)} type='button' className="absolute right-3 top-6 text-gray-500">
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <Button type="submit" className="w-full">
                {
                  loading ? (
                    <>
                      <Loader2 className='mr-2 w-4 h-4 animate-spin' />
                      Please wait...
                    </>
                  ) : "Sign up"
                }
              </Button>
              <p className="text-center text-gray-600 dark:text-gray-300">Already have an account? <Link to={"/login"}><span className="underline cursor-pointer hover:text-gray-800 dark:hover:text-gray-100">Sign in</span></Link></p>

            </form>
          </CardContent>
        </Card>
      </div>

    </div>
  )
}

export default Signup
