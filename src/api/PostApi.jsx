import axios from "axios";

const api = axios.create({
    baseURL : "https://jsonplaceholder.typicode.com/"
})

// get method
export  const PostApi = () =>{
    return api.get("posts"); // return is neccessary 
}

// Delete method 
export const DeletePost = (id)=>{
    return api.delete(`/posts/${id}`)
} 

// Post method --> change in that 
export const PostData = (post)=>{
 return api.post("/posts" , post)
}

// put method --> Update the Api post 
export const UpdateData = (id , post)=>{
    return api.put(`/posts/${id}` , post);
}