import React from 'react'
const PostPage = async ({ params }: { params: Promise<{ posts: string }> }) => {
    return(
        <div><h1> Posts</h1></div>
    )
}
export default PostPage