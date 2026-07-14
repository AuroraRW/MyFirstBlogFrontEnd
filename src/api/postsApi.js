import API from './axiosConfig'

export const getPosts = () => {
  try {
    return API.get('/posts/')
      .then((res) => res.data)
  }
  catch (e) {
    console.error(e)
    return []
  }
}

export const getPost = (postSlug) => {
  try {
    return API.get(`/posts/${postSlug}`)
      .then((res) => res.data)
  }
  catch (e) {
    console.error(e)
    return {}
  }
}

export const createPost = async (postData) => {
  try {
    const response = await API.post('/posts/', postData)
    return { success: true, data: response.data }
  } catch (error) {
    return {
      success: false,
      errors: error.response?.data?.errors || ['An unexpected error occurred'],
    }
  }
}
