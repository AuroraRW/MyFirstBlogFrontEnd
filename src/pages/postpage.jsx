import React, { useState } from 'react';

export default function NewPostPage() {
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [globalError, setGlobalError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFieldErrors({});
    setGlobalError('');

    try {
      const response = await fetch('http://localhost:5000/posts', { // Replace with your actual ASP.NET base URL
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ 
          title: title, 
          description: description 
        }),
      });

      if (response.ok) {
        const data = await response.json();
        window.location.replace(`/postpageslug?slug=${data.title}`); 
        return;
      }

      if (response.status === 400) {
        const problemDetails = await response.json();
        
        if (problemDetails.errors) {
          const parsedErrors = {};

          Object.keys(problemDetails.errors).forEach((key) => {
            const localizedKey = key.toLowerCase();
            parsedErrors[localizedKey] = problemDetails.errors[key].join(' ');
          });
          
          setFieldErrors(parsedErrors);
        } else {
          setGlobalError(problemDetails.title || 'Validation failed.');
        }
      } else {
        setGlobalError(`Server responded with an unexpected error status: ${response.status}`);
      }

    } catch (error) {
      setGlobalError('Unable to connect to the ASP.NET server. Please check your API network logs.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', padding: '20px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      <h2>Create New Post</h2>

      {globalError && (
        <div style={{ color: '#721c24', backgroundColor: '#f8d7da', border: '1px solid #f5c6cb', padding: '12px', borderRadius: '4px', marginBottom: '15px' }}>
          {globalError}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="title" style={{ display: 'block', marginBottom: '6px', fontWeight: '600' }}>
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '8px 12px',
              fontSize: '15px',
              border: `1px solid ${fieldErrors.title ? '#dc3545' : '#ccc'}`,
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {fieldErrors.title && (
            <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>{fieldErrors.title}</div>
          )}
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="description" style={{ display: 'block', marginBottom: '6px', fontWeight: '600' }}>
            Description
          </label>
          <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isSubmitting}
            style={{
              width: '100%',
              padding: '8px 12px',
              fontSize: '15px',
              border: `1px solid ${fieldErrors.description ? '#dc3545' : '#ccc'}`,
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {fieldErrors.description && (
            <div style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px' }}>{fieldErrors.description}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            padding: '10px 16px',
            fontSize: '15px',
            border: 'none',
            borderRadius: '4px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            opacity: isSubmitting ? 0.7 : 1,
            fontWeight: '600'
          }}
        >
          {isSubmitting ? 'Creating...' : 'Create Post'}
        </button>
      </form>
    </div>
  );
}