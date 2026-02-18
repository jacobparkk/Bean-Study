'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import React from 'react';
import Image from 'next/image';

export default function EditLocationPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const unwrappedParams = React.use(params as any) as { id: string };
  const id = unwrappedParams?.id || (params as any).id;

  const [formData, setFormData] = useState({
    name: "",
    imageUrl: "",
    description: "",
    displayPhone: "",
    address1: "",
    address2: "",
    address3: "",
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLocation() {
      try {
        const res = await fetch(`/api/locations/${id}`);
        const data = await res.json();
        
        if (!data.success) {
          setError("Location not found");
          return;
        }

        const loc = data.location;
        const addresses = loc.location?.displayAddress || [];

        setFormData({
          name: loc.name || "",
          imageUrl: loc.imageUrl || "",
          description: loc.description || "",
          displayPhone: loc.displayPhone || "",
          address1: addresses[0] || "",
          address2: addresses[1] || "",
          address3: addresses[2] || "",
        });
      } catch (err) {
        setError("Failed to load location data");
      } finally {
        setIsLoading(false);
      }
    }

    if (id) fetchLocation();
  }, [id]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch(`/api/locations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          imageUrl: formData.imageUrl,
          description: formData.description,
          displayPhone: formData.displayPhone,
          location: {
            displayAddress: [
              formData.address1,
              formData.address2,
              formData.address3
            ].filter(Boolean),
          },
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Update failed");
      }

      router.push(`/locations/${id}`);
      router.refresh(); 
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  }

  if (isLoading) return <div className="login-page"><p>Loading...</p></div>;
  if (error) return <div className="login-page"><p className="error-message">{error}</p></div>;

  return (
    <main className="login-page">
      <div className="login-container" style={{ maxWidth: '600px' }}>
        <div className="login-header">
           <Image
              src="/logo.png"
              alt="BeanStudy Logo"
              width={60}
              height={60}
              className="login-logo"
            />
          <h1 className="login-title" style={{ fontSize: '2rem' }}>Edit Study Spot</h1>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label htmlFor="name">Location Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="imageUrl">Image URL</label>
            <input
              type="text"
              id="imageUrl"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="displayPhone">Phone Number</label>
            <input
              type="text"
              id="displayPhone"
              name="displayPhone"
              value={formData.displayPhone}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address1"
              placeholder="Line 1"
              value={formData.address1}
              onChange={handleChange}
              className="form-input"
              style={{ marginBottom: '10px' }}
            />
            <input
              type="text"
              name="address2"
              placeholder="Line 2 (optional)"
              value={formData.address2}
              onChange={handleChange}
              className="form-input"
              style={{ marginBottom: '10px' }}
            />
            <input
              type="text"
              name="address3"
              placeholder="Line 3 (optional)"
              value={formData.address3}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input"
              style={{ minHeight: '120px', resize: 'vertical' }}
              required
            ></textarea>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button
              type="button"
              className="login-back-btn"
              onClick={() => router.back()}
            >
              Cancel
            </button>
            <button type="submit" className="login-submit-btn">
              Save Changes
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}