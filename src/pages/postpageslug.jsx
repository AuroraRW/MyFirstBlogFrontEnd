// import React from 'react';
// import { useState,useEffect } from 'react';
// export default function BlogPostDetailPage() {
//     const pathname=window.location.pathname;
//     const getstuff = pathname.split('/');
//     const slug = getstuff[getstuff.length - 1];
//     const getslug = new URLSearchParams(window.location.search);
//     const slugparam = getslug.get('slug');
//     const [title, setTitle] = useState('');
//     const[description, setDescription] = useState('');
//     const [boop, setSlug] = useState('');
//     useEffect(() => {
//         const fetchPostDetails = async () => {
//             try {
//                 const response = await fetch(`http://localhost:5000/posts/${slugparam}`, { // Replace with your actual ASP.NET base URL
//                     method: 'GET',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Accept': 'application/json'
//             }
//         });

//         setTitle(response.title);
//         setDescription(response.description);
//         setSlug(response.slug);
//     }
//     catch (error) {
//         console.error('Error fetching post details:', error);
//     }})

//     return (
//         <div style={{ padding: '24px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
//         <main style={{ border: '1px solid #ccc', padding: '24px', borderRadius: '8px', backgroundColor: '#fafafa' }}>
//             <h2>output</h2>
//             <p>Title:{title}</p>
//             <p>Description:{description}</p>
//             <p>Slug:{boop}</p>
//         </main>
//         </div>
//     );
// }

import React, { useState, useEffect } from 'react';

export default function BlogPostDetailPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [boop, setSlug] = useState('');
    const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
        const fetchPostDetails = async () => {
            try {
                const pathname = window.location.pathname;
                const getstuff = new URLSearchParams(window.location.search);
                const slugparam = getstuff.get('slug');
                const response = await fetch(`http://localhost:5000/posts/${slugparam}`, { 
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // 3. Await the JSON stream decode parsing step
                    const data = await response.json();

                    // 4. Map the API response attributes to your states
                    setTitle(data.title || '');
                    
                    // Fallback to data.body if your backend payload matches the JSON schema seen earlier
                    setDescription(data.body); 
                    setSlug(data.slug);
                } else {
                    console.error('Server responded with an error status:', response.status);
                }
            } catch (error) {
                console.error('Error fetching post details:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPostDetails();
    }, []); 

    if (isLoading) {
        return <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>Loading post details...</div>;
    }

    return (
        <div style={{ padding: '24px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            <main style={{ border: '1px solid #ccc', padding: '24px', borderRadius: '8px', backgroundColor: '#fafafa' }}>
                <h2>Output</h2>
                <p><strong>Title:</strong> {title}</p>
                <p><strong>Description:</strong> {description}</p>
                <p><strong>Slug:</strong> {boop}</p>
            </main>
        </div>
    );
}