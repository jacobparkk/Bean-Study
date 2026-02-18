'use client';

import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { getLocations, saveLocations, type Location } from '@/lib/locationData';

export default function AdminPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const isAdmin = (session?.user as any)?.role === 'admin';
  const [locations, setLocations] = useState<Location[]>([]);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Omit<Location, 'id'>>({
    name: '',
    description: '',
    image: '/book-logo.png',
    address: '',
    hours: ''
  });

  useEffect(() => {
    if (session && !isAdmin) {
      router.push('/locations');
      return;
    }
    
    if (isAdmin) {
      const loadedLocations = getLocations();
      setLocations(loadedLocations);
    }
  }, [isAdmin, router, session]);

  useEffect(() => {
    if (locations.length > 0 && isAdmin) {
      saveLocations(locations);
    }
  }, [locations, isAdmin]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingLocation) {
      const updatedLocations = locations.map(loc =>
        loc.id === editingLocation.id
          ? { ...formData, id: editingLocation.id }
          : loc
      );
      setLocations(updatedLocations);
      saveLocations(updatedLocations);
    } else {
      const newLocation: Location = {
        ...formData,
        id: Date.now().toString()
      };
      const updatedLocations = [...locations, newLocation];
      setLocations(updatedLocations);
      saveLocations(updatedLocations);
    }

    setFormData({
      name: '',
      description: '',
      image: '/book-logo.png',
      address: '',
      hours: ''
    });
    setEditingLocation(null);
    setShowForm(false);
  };

  const handleEdit = (location: Location) => {
    setEditingLocation(location);
    setFormData({
      name: location.name,
      description: location.description,
      image: location.image,
      address: location.address,
      hours: location.hours
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this location?')) {
      const updatedLocations = locations.filter(loc => loc.id !== id);
      setLocations(updatedLocations);
      saveLocations(updatedLocations);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      description: '',
      image: '/book-logo.png',
      address: '',
      hours: ''
    });
    setEditingLocation(null);
    setShowForm(false);
  };

  if (!isAdmin) {
    return null; 
  }

  return (
    <main>
      <div className="admin-container">
        <div className="admin-header">
          <h1>Admin Panel - Manage Locations</h1>
          <p>Create, update, and delete study locations</p>
        </div>

        <button
          className="add-location-btn"
          onClick={() => {
            setShowForm(true);
            setEditingLocation(null);
            setFormData({
              name: '',
              description: '',
              image: '/book-logo.png',
              address: '',
              hours: ''
            });
          }}
        >
          + Add New Location
        </button>

        {showForm && (
          <div className="admin-form-container">
            <form className="admin-form" onSubmit={handleSubmit}>
              <h2>{editingLocation ? 'Edit Location' : 'Add New Location'}</h2>
              
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Location name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  placeholder="Location description"
                  rows={4}
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address *</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  placeholder="Location address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="hours">Hours *</label>
                <input
                  type="text"
                  id="hours"
                  name="hours"
                  value={formData.hours}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Mon-Fri: 7AM-9PM"
                />
              </div>

              <div className="form-group">
                <label htmlFor="image">Image URL</label>
                <input
                  type="text"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="/book-logo.png"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  {editingLocation ? 'Update Location' : 'Add Location'}
                </button>
                <button type="button" className="cancel-btn" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="admin-locations-grid">
          {locations.map((location) => (
            <div key={location.id} className="admin-location-card">
              <div className="admin-location-image-container">
                <Image
                  src={location.image}
                  alt={location.name}
                  width={300}
                  height={200}
                  className="admin-location-image"
                />
              </div>
              <div className="admin-location-content">
                <h2 className="admin-location-name">{location.name}</h2>
                <p className="admin-location-description">{location.description}</p>
                <div className="admin-location-details">
                  <p>📍 {location.address}</p>
                  <p>🕐 {location.hours}</p>
                </div>
                <div className="admin-location-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(location)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(location.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

