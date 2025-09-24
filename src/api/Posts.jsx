import { useEffect, useState } from "react";
import { DeletePost, PostApi } from "./PostApi";
import "./Posts.css";
import { Fields } from "./HeaderFields";

const Posts = () => {
  const [data, setData] = useState([]);
  const [UpdateApiData , setUpdateApiData] = useState({});

  // this will get us the containers with data
  const getApiData = async () => {
    try {
      const res = await PostApi();
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getApiData();
  }, []);

  // function to delete a Post
  const handlDeletePost = async (id) => {
  try {
    const res = await DeletePost(id);
    if (res.status === 200) {
      const NewUpdatedPost = data.filter((curPost) => curPost.id !== id); // it means condn matches (== means it will show that container only but we want excpet from it so !==)
      setData(NewUpdatedPost);
    }
  } catch (error) {
    console.log(error);
  }
};

//  handle update change 
  const handleUpdateChange = (curElem) =>{
     setUpdateApiData(curElem);
  }

  return (
    <>
    <section>
      <Fields data = {data} 
      setData = {setData}
      UpdateApiData = {UpdateApiData}
      setUpdateApiData = {setUpdateApiData}
      />
    </section>
    <section className="posts-section">
      <h2 className="posts-title">Posts</h2>
      <ol className="posts-list">
        {data.map((curElem) => {  
          const { id, body, title } = curElem;
          return (
            <li key={id} className="post-item">
              <p>ID: {id}</p>
              <h3 className="post-item-title">{title}</h3>
              <p className="post-item-body">{body}</p>
              <div className="post-item-actions">
                <button className="btn edit-btn" onClick={()=>handleUpdateChange(curElem)}>Edit</button>
                <button
                  className="btn delete-btn"
                  onClick={() => handlDeletePost(id)}
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
    </>
  );
};

export default Posts;
