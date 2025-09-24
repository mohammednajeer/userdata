import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UseContext";

function Gettinguser() {
  const nav = useNavigate();
  const { setPostData } = useContext(UserContext); 
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:4000/users")
      .then(res => setData(res.data))
      .catch(er => console.log(er));
  }, []);

  const getPost = (id) => {
    axios.get(`http://localhost:4000/posts/${id}`)
      .then(res => {
        setPostData(res.data); 
        nav("/postpage");      
      })
      .catch(er => console.log(er));
  };

  return (
    <div>
      {data.map(user => (
        <li key={user.id}>
          {user.name} 
          <button onClick={() => getPost(user.id)}>post</button>
        </li>
      ))}
    </div>
  );
}

export default Gettinguser;

