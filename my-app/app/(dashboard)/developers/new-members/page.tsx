import React from 'react'
import Link from 'next/link'
const NewMembersPage = () => {
    return(
        <div> 
        <h1>Join Page</h1>
            <ul>
                <Link href={"/developers/newmembers/1"}><li> New-Members</li></Link>
           </ul>
            </div>
    )
}
export default NewMembersPage