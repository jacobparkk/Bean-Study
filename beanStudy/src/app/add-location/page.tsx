"use client";
import { useState } from "react";
import React from "react";
import styles from "./page.module.css";

export default function AddLocationPage() {
  const [formData, setFormData] = useState({
  name: "",
  imageUrl: "",
  description: "",
  displayPhone: "",
  address1: "",
  address2: "",
  address3: "",
});

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/locations/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
        name: formData.name,
        imageUrl: formData.imageUrl,
        description: formData.description,
        displayPhone: formData.displayPhone || undefined,
        location: {
        displayAddress: [
            formData.address1,
            formData.address2,
            formData.address3
        ].filter(Boolean), //removes empty strings
        },  
    }),

      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to add location");
        setIsLoading(false);
        return;
      }

    setSuccess("Location added successfully!");
    setFormData({
        name: "",
        imageUrl: "",
        description: "",
        displayPhone: "",
        address1: "",
        address2: "",
        address3: "",
    });
      setIsLoading(false);
    } catch (err) {
      setError("Something went wrong");
      setIsLoading(false);
    }
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Add a New Study Spot</h1>

      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <label htmlFor="name" className={styles.label}>
          Location Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={styles.input}
          required
        />

        <br />

        <label htmlFor="imageUrl" className={styles.label}>
          Image URL
        </label>
        <input
          type="text"
          id="imageUrl"
          name="imageUrl"
          value={formData.imageUrl}
          onChange={handleChange}
          className={styles.input}
          required
        />

        <br />

        <label htmlFor="displayPhone" className={styles.label}>
  Phone Number (optional)
</label>
<input
  type="text"
  id="displayPhone"
  name="displayPhone"
  value={formData.displayPhone}
  onChange={handleChange}
  className={styles.input}
/>

<label htmlFor="address1" className={styles.label}>
    Address Line 1
    </label>
    <input
        type="text"
        id="address1"
        name="address1"
        value={formData.address1}
        onChange={handleChange}
        className={styles.input}
    />

    <label htmlFor="address2" className={styles.label}>
        Address Line 2 (optional)
        </label>
        <input
        type="text"
        id="address2"
        name="address2"
        value={formData.address2}
        onChange={handleChange}
        className={styles.input}
        />

    <label htmlFor="address3" className={styles.label}>
        Address Line 3 (optional)
        </label>
        <input
        type="text"
        id="address3"
        name="address3"
        value={formData.address3}
        onChange={handleChange}
        className={styles.input}
        />


        <label htmlFor="description" className={styles.label}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className={styles.textarea}
          required
        ></textarea>

        <br />

        <button type="submit" className={styles.submitButton} disabled={isLoading}>
          {isLoading ? "Adding..." : "Add Location"}
        </button>
      </form>
    </div>
  );
}
