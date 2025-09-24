import React, { useContext } from "react";
import { UserContext } from "./Usecontext";

function Page2() {
  const { postData } = useContext(UserContext);

  if (!postData) return <div>No post selected</div>;

  return (
    <div>
      <h2>{postData.title}</h2>
      <p>{postData.body}</p>
    </div>
  );
}

export default Page2;
