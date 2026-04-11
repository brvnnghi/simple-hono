const NewPost = (props: any) => {

    return (
        <form class="border-2 border-black bg-white shadow-[4px_4px_0_0] p-4 sm:p-6 my-6">
            <label for="title">
                <span class="text-sm font-semibold"> Title </span>
                <textarea 
                    id="title"
                    row={3}
                    class="mt-0.5 w-full border-2 border-black focus:ring-2 focus:ring-yellow-300" 
                    onChange={props.handler}
                />
            </label>
            <label for="author">
                <span class="text-sm font-semibold"> Author </span>
                <input type="text" id="author" class="mt-0.5 w-full border-2 border-black focus:ring-2 focus:ring-yellow-300" />
            </label>
        </form>
    )
}

export default NewPost