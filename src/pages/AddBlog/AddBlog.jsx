import React from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import useAuth from '../../Custom Hooks/useAuth';
import { Headers } from '@tanstack/react-table';

const AddBlog = () => {
    const { user } = useAuth()

    const handleAddBlog = e => {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const blogData = Object.fromEntries(formData.entries());

        axios.post('https://assignment-11-server-chi-one.vercel.app/blogs',blogData , {headers:{authorization: `Bearer ${user.accessToken}`}})
            .then((res) => {
                if (res.data.insertedId) {
                    form.reset();
                    Swal.fire({
                        title: "Blog Added Successfully",
                        icon: "success",
                        draggable: false,
                        timer:'1000'
                    });
                }
            })
            .catch(() => { 
                Swal.fire({
                        title: "blog Dosent Addeded",
                        icon: "error",
                        draggable: false,
                        timer:'1000'
                    });
             })
    }

    return (
        <div className='lg:px-28 md:px-20 px-5 md:py-17 py-5 space-y-8 border border-gray-400 rounded-2xl'>
            <div className='text-center space-y-8'>
                <h2 className='text-5xl font-bold'>Add Blog</h2>
                <p className='font-sans md:px-15 px-5'>"Add Blog" allows users to create and publish a new blog post by providing a title, content, images, and relevant tags. Use this section to share your thoughts, experiences, or information with your audience in a structured and visually engaging way.</p>
            </div>
            <form onSubmit={handleAddBlog}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                    <fieldset className='fieldset p-0'>
                        <label className="label">Blog Title</label>
                        <input type="text" className="input w-full bg-background-color" name='title' required placeholder="Title" />
                    </fieldset>

                    {/* dropdown */}
                    <fieldset className="fieldset p-0">
                        <label className="label">Category</label>
                        <select defaultValue="Pick a Category" name='select' className="select w-full bg-background-color">
                            <option value={'Career & Freelancing'}>Career & Freelancing</option>
                            <option value={'Tech Tips & Tutorials'}>Tech Tips & Tutorials</option>
                            <option value={'DevOps & Deployment'}>DevOps & Deployment</option>
                            <option value={'Mobile App Development'}>Mobile App Development</option>
                            <option value={'Cybersecurity'}>Cybersecurity</option>
                            <option value={'AI & Machine Learning'}>AI & Machine Learning</option>
                            <option value={'Programming'}>Programming</option>
                            <option value={'Web Development'}>Web Development</option>
                            <option value={'Tech News'}>Tech News</option>
                            <option value={'Web Design'}>Web Design</option>
                        </select>
                    </fieldset>

                    <fieldset className='fieldset '>
                        <label className="label">Description</label>
                        <input type="text" className="input w-full bg-background-color" name='description' placeholder="Description" required />
                    </fieldset>

                    <fieldset className='fieldset '>
                        <label className="label"> User Email </label>
                        <input type="text" className="input w-full bg-background-color" name='email' placeholder="User Email" value={user.email} readOnly />
                    </fieldset>
                </div>
                <fieldset className='fieldset '>
                    <label className="label">Photo</label>
                    <input type="text" className="input w-full bg-background-color" name='photo' placeholder="Photo Url" required />
                </fieldset>
                <fieldset className='fieldset'>
                    <textarea rows={10} className='resize-none w-full  m-2 border p-3 rounded-[5px] border-gray-400' placeholder='Your Description' name='longDescription' required></textarea>
                </fieldset>

                <fieldset className='fieldset'>
                    <input type="submit" value="Creat" className='w-full  m-2 border py-3 rounded-[5px] cursor-pointer border-gray-400' />
                </fieldset>
            </form>
        </div>
    );
};

export default AddBlog;