// components/ImageUploader.tsx

"use client";

import { useState, ChangeEvent, FormEvent } from 'react';
import { useSession } from "next-auth/react"; // 👈 Import the hook

export const ImageUploader = () => {
    // 1. Use the useSession hook to get session data
    const { data: session, status } = useSession();

    const [title, setTitle] = useState<string>('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [statusMessage, setStatusMessage] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // File change handler remains the same...
    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            setSelectedFile(null);
            return;
        }
        setSelectedFile(file);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatusMessage('');

        // 2. Access the token directly from the session object
        // Note: session.accessToken requires type augmentation (see below)
        const accessToken = session?.accessToken;

        if (status !== 'authenticated' || !accessToken) {
            setStatusMessage('You must be signed in to upload an image.');
            return;
        }

        if (!selectedFile || !title) {
            setStatusMessage('Please select an image and provide a title.');
            return;
        }

        setIsLoading(true);

        const formData = new FormData();
        formData.append('image', selectedFile); // The key 'image' must match your backend model property
        formData.append('title', title);       // The key 'title' must also match


        try {
            const response = await fetch('http://localhost:5230/api/v1/user-gallery/image', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                },
                body: formData
            });

            if (response.ok) {
                setStatusMessage('Image uploaded successfully! ✅');
                setTitle('');
                setSelectedFile(null);
            } else {
                const errorData = await response.json();
                setStatusMessage(`Upload failed: ${errorData.title || response.statusText}`);
            }
        } catch (error) {
            setStatusMessage('An unexpected error occurred.');
            console.error('Fetch Error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // You can conditionally render based on authentication status
    if (status === "loading") {
        return <p>Loading session...</p>;
    }

    if (status !== "authenticated") {
        return <p>Access Denied. Please sign in.</p>;
    }

    return (
        // Your form JSX remains the same...
        <div style={{ maxWidth: '500px', margin: 'auto', padding: '20px' }}>
            <h2>Upload New Image</h2>
            <form onSubmit={handleSubmit}>
                {/* ... form inputs ... */}
                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="title">Image Title:</label>
                    <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ width: '100%', padding: '8px', marginTop: '5px', backgroundColor: 'white' }} />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="image">Select Image:</label>
                    <input id="image" type="file" accept="image/*" onChange={handleFileChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
                    {selectedFile && <p>Selected: {selectedFile.name}</p>}
                </div>
                <button type="submit" disabled={isLoading} style={{ padding: '10px 15px' }}>
                    {isLoading ? 'Uploading...' : 'Upload Image'}
                </button>
            </form>
            {statusMessage && <p style={{ marginTop: '20px' }}>{statusMessage}</p>}
        </div>
    );
};