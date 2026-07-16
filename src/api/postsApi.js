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
export const createPost = (postData) => {
  return API.post('/posts/', postData)
    .then((res) => ({ success: true, data: res.data }))
    .catch((error) => {
      const errors = error.response?.data?.errors || ['Something went wrong']
      return { success: false, errors }
    })
}
