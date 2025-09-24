"use client";

import React, { useState } from "react";

type Property = {
  id: number;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  size: number; // in sqft
};

const sampleProperties: Property[] = [
  {
    id: 1,
    title: "Luxury Villa in Islamabad",
    price: 45000000,
    location: "Islamabad, Pakistan",
    bedrooms: 5,
    bathrooms: 4,
    size: 5000,
  },
  {
    id: 2,
    title: "Modern Apartment in Lahore",
    price: 15000000,
    location: "Lahore, Pakistan",
    bedrooms: 3,
    bathrooms: 2,
    size: 1800,
  },
  {
    id: 3,
    title: "Family House in Karachi",
    price: 25000000,
    location: "Karachi, Pakistan",
    bedrooms: 4,
    bathrooms: 3,
    size: 3200,
  },
];

export default function RealEstatePage() {
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");

  const filtered = sampleProperties.filter((p) => {
    const matchSearch =
      search.trim() === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase());

    const matchMin = minPrice === "" || p.price >= Number(minPrice);
    const matchMax = maxPrice === "" || p.price <= Number(maxPrice);

    return matchSearch && matchMin && matchMax;
  });

  return (
    <main
      style={{
        fontFamily: "Inter, Arial, sans-serif",
        background: "#f5f7fb",
        minHeight: "100vh",
        padding: 24,
      }}
    >
      <section
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          background: "white",
          padding: 20,
          borderRadius: 12,
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: 28,
            fontWeight: 800,
            color: "#0b5cff",
            textAlign: "center",
          }}
        >
          🏡 Real Estate Listings
        </h1>

        {/* Filters */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 20,
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search by title or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              padding: 10,
              borderRadius: 8,
              border: "1px solid #d0d7e2",
            }}
          />
          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : "")}
            style={{
              width: 140,
              padding: 10,
              borderRadius: 8,
              border: "1px solid #d0d7e2",
            }}
          />
          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : "")}
            style={{
              width: 140,
              padding: 10,
              borderRadius: 8,
              border: "1px solid #d0d7e2",
            }}
          />
        </div>

        {/* Properties */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20,
            marginTop: 24,
          }}
        >
          {filtered.length === 0 ? (
            <div style={{ gridColumn: "1/-1", textAlign: "center", color: "#6b7280" }}>
              No properties found.
            </div>
          ) : (
            filtered.map((p) => (
              <div
                key={p.id}
                style={{
                  background: "#fafafa",
                  borderRadius: 12,
                  padding: 16,
                  border: "1px solid #e5e7eb",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#111827" }}>
                  {p.title}
                </h3>
                <div style={{ color: "#374151", fontSize: 14 }}>{p.location}</div>
                <div style={{ fontWeight: 600, color: "#0b5cff" }}>
                  Rs {p.price.toLocaleString()}
                </div>
                <div style={{ fontSize: 13, color: "#4b5563" }}>
                  {p.bedrooms} Beds • {p.bathrooms} Baths • {p.size} sqft
                </div>
                <button
                  style={{
                    marginTop: "auto",
                    padding: "8px 12px",
                    borderRadius: 8,
                    background: "#0b5cff",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onClick={() => alert(`More details about: ${p.title}`)}
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
