import React from 'react'
import Link from 'next/link'
const TopRatedPage = () => {
   return(
    <div> 
        <h1>Top-Rated Page</h1>
            <ul>
                <Link href={"/developers/top-rated/1"}><li>Developer 1</li></Link>
                <Link href={"/developers/top-rated/2"}><li>Developer 2</li></Link>
                <Link href={"/developers/top-rated/2"}><li>Developer 2</li></Link>
           
           </ul>
            </div>
   )
}
export default TopRatedPage