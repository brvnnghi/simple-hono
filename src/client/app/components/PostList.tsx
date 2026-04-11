import { useState } from "hono/jsx/dom"

import Post from "./Post"
import NewPost from "./NewPost"

export default function PostList() {

  const [title, setTitle] = useState("");

  function changeBodyHandler (e: any) {
        setTitle(e.target.value)
  }

  return (
    <div className="space-y-6 mt-6">
      <NewPost handler={changeBodyHandler} />
      <Post title={title} author="Alex" />
      <Post title="My second Post" author="Huu Nghi" />
    </div>
   )
}