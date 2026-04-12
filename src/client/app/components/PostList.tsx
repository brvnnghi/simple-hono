import { useState } from "hono/jsx/dom"

import Post from "./Post"
import Modal from "./Modal"
import NewPost from "./NewPost"

export default function PostList() {

  // set modal state
  const [isModalOpen, setIsModalOpen] = useState(false)

  // open and close modal handlers
  function openModal() {
    setIsModalOpen(true)
  }

  function closeModal() {
    setIsModalOpen(false)
  }

  // set updated form values
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")

  const [posts, setPosts] = useState([
    { id: 1, title: "My first Post", author: "Alex" },
    { id: 2, title: "My second Post", author: "Huu Nghi" },
  ])

  function handleSubmit(event: Event) {
    event.preventDefault()

    const nextTitle = title.trim()
    const nextAuthor = author.trim()

    if (!nextTitle || !nextAuthor) {
      return
    }

    setPosts((currentPosts) => [
      ...currentPosts,
      {
        id: Date.now(),
        title: nextTitle,
        author: nextAuthor,
      },
    ])
    setTitle("")
    setAuthor("")
    closeModal()
  }

  return (
    <div className="space-y-6 mt-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Posts</h2>
        <button
          type="button"
          className="border-2 border-black bg-yellow-300 px-4 py-2 text-sm font-semibold shadow-[2px_2px_0_0] hover:bg-yellow-200 focus:outline-0 focus:ring-2 focus:ring-yellow-300"
          onClick={openModal}
        >
          New Post
        </button>
      </div>
      {/* a modal needs 2 props: open state, and onClose handler */}
      <Modal open={isModalOpen} onClose={closeModal}>
        <NewPost
          title={title}
          author={author}
          onTitleChange={setTitle}
          onAuthorChange={setAuthor}
          onSubmit={handleSubmit}
        />
      </Modal>
      {posts.map((post) => (
        <Post key={post.id} title={post.title} author={post.author} />
      ))}
    </div>
   )
}
