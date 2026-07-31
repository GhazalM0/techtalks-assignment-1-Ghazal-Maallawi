import React from 'react'

const CommunityPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    return (
        <div> Communities Page: {slug} </div>
    )
}
export default CommunityPage