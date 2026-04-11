import PostList from "./components/PostList"

const App = () => {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 md:px-8">

      <article class="border-2 border-black bg-white shadow-[4px_4px_0_0]">
        <div class="bg-yellow-300 p-3">
          <div class="flex items-center justify-between">
            <strong class="text-xs/none font-bold uppercase">Newsfeed</strong>

            <div class="flex gap-1">
              <div class="size-3 border-2 border-black bg-white"></div>
              <div class="size-3 border-2 border-black bg-white"></div>
            </div>
          </div>
        </div>

        <div class="border-t-2 border-black p-4 sm:p-6">
          <h3 class="text-lg font-semibold text-black">What's on your mind?</h3>

          <p class="mt-2 mb-5 text-sm text-pretty">
            You can share your thoughts, feelings, and ideas with your friends and followers. Whether it's a quick update, a photo, or a video, you can express yourself in any way you like. Just remember to be respectful and kind to others, and to follow the community guidelines. Happy sharing!
          </p>

          <a class="border-2 border-black bg-white px-4 py-2 text-sm font-semibold text-black shadow-[2px_2px_0_0] hover:bg-yellow-300 focus:ring-2 focus:ring-yellow-300 focus:outline-0" href="#">
            Click Here
          </a>
        </div>
        
      </article>
      
      <PostList />
    </main>
  )
}

export default App