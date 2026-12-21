interface NewPostProps {
  title: string
  author: string
  onTitleChange: (value: string) => void
  onAuthorChange: (value: string) => void
  onSubmit: (event: Event) => void
}

const NewPost = (props: NewPostProps) => {
  return (
    <form class="space-y-4" onSubmit={props.onSubmit}>
      <label for="title" class="block">
        <span class="text-sm font-semibold">Title</span>
        <textarea
          id="title"
          rows={4}
          value={props.title}
          class="mt-1 w-full rounded-xl border-2 border-black px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          onChange={(event) =>
            props.onTitleChange((event.currentTarget as HTMLTextAreaElement).value)
          }
        />
      </label>

      <label for="author" class="block">
        <span class="text-sm font-semibold">Author</span>
        <input
          type="text"
          id="author"
          value={props.author}
          class="mt-1 w-full rounded-xl border-2 border-black px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          onChange={(event) =>
            props.onAuthorChange((event.currentTarget as HTMLInputElement).value)
          }
        />
      </label>

      <div class="flex items-center justify-end gap-3 pt-2">
        <button
          type="submit"
          class="rounded-xl border-2 border-black bg-yellow-300 px-4 py-2 font-semibold shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-300"
        >
          Publish
        </button>
      </div>
    </form>
  )
}

export default NewPost
