import React from 'react'

export default function Faq (){
    return (
        <div className='max-w-7xl mx-auto px-4'>
            <h2 className='text-3xl text-center font-bold text-primary-color mb-10'>FAQ</h2>
            <div className="collapse collapse-arrow border ">
                <input type="radio" name="my-accordion-2" defaultChecked />
                <div className="collapse-title font-semibold">What is this website about?</div>
                <div className="collapse-content text-sm">This website is a tech-focused blogging platform where developers, learners, and tech enthusiasts can share knowledge, tutorials, and insights on the latest technologies and trends.</div>
            </div>
            <div className="collapse collapse-arrow border ">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">How can I create a blog post?</div>
                <div className="collapse-content text-sm">After signing in, you can go to the “Add Blog” section, fill in the title, category, and content, and upload an image. Once submitted, your post will be published instantly.</div>
            </div>
            <div className="collapse collapse-arrow border ">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">Can I edit or delete my own blog?</div>
                <div className="collapse-content text-sm">Yes! You can easily update or delete your own blogs from your dashboard or from the blog details page using the “Update” or “Delete” button.</div>
            </div>
            <div className="collapse collapse-arrow border ">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">How does the comment system work?</div>
                <div className="collapse-content text-sm">Any logged-in user can comment on blogs to share their opinions or ask questions — except the blog owner, who can’t comment on their own posts.</div>
            </div>
            <div className="collapse collapse-arrow border ">
                <input type="radio" name="my-accordion-2" />
                <div className="collapse-title font-semibold">Is there a like or dislike system?</div>
                <div className="collapse-content text-sm">Yes! You can like or unlike any blog post to show appreciation or feedback. The total number of likes and dislikes is visible to everyone.</div>
            </div>
        </div>
    )
}
