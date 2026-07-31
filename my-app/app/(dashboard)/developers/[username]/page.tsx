import React from 'react'
const DeveloperPage = async ({ params }: { params: Promise<{ username: string }> }) => {

    const test = await params;
    const username = test.username
    return (<>
        <div><h1> Username</h1></div>

        <div>
            <p>
                Name:
            </p>
            <p>
                Title:
            </p>
            <p>
                Projects:
            </p>
            <p>
                Bio:
            </p>
        </div>
    </>


    )
}
export default DeveloperPage
