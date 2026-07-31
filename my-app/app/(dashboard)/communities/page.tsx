import React from 'react'
import Link from "next/link"
const CommunityPage = () => {
    return (
        <div>
            <h1> Communities Page</h1>
        <ul>
              <Link href={"/app/communities/1"}><li>Community 1</li></Link>
              <Link href={"/app/communities/2"}><li>Community 2</li></Link>
              <Link href={"/app/communities/3"}><li>Community 3</li></Link>
              <Link href={'/app/joinbutton/4'}><li>Join Now</li></Link>
        </ul>
        </div>
    )
}
export default CommunityPage