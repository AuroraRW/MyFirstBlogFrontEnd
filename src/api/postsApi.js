import API from "./axiosConfig";

// --------------------
// GET ALL POSTS
// --------------------
export const getPosts = async () => {
  try {
    const res = await API.get("/posts/");
    return res.data;
  } catch (error) {
    console.error("getPosts error:", error);
    return [];
  }
};

// --------------------
// GET SINGLE POST
// --------------------
export const getPost = async (postSlug) => {
  console.log("SHIV: " + postSlug);
  try {
    const res = await API.get(`/posts/${postSlug}`);
    return res.data;
  } catch (error) {
    console.error("getPost error:", error);
    return {};
  }
};

// --------------------
// CREATE POST (FIXED)
// --------------------
export const createPost = async (post) => {
  try {
    const res = await API.post("/posts/", post);
    console.log(res.data);
    res.data.slug = res.data;
    return res.data;
  } catch (error) {
    console.error("createPost error:", error);
    throw {
      response: {
        data: error.response?.data || {
          errors: ["Network error or server not reachable"],
        },
      },
    };
  }
};