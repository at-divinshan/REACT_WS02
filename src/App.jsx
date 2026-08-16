import { useState } from 'react'

import './App.css'

function ProfileCard({ name, age, bio, image }) {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h3 style={styles.name}>{name}</h3>
      <p style={styles.age}>Age: {age}</p>
      <p style={styles.bio}>{bio}</p>
    </div>
  );
}

export default function App() {
  // Array of 12 different profile data objects
  const profiles = [
    {
      name: "Alice Johnson",
      age: 28,
      bio: "Frontend developer who loves building clean UIs with React and Tailwind CSS.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
    },
    {
      name: "David Smith",
      age: 34,
      bio: "Backend engineer focused on scalable cloud architecture and microservices.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150"
    },
    {
      name: "Elena Rostova",
      age: 25,
      bio: "UI/UX designer passionate about minimalist design and user research.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
    },
    {
      name: "Marcus Chen",
      age: 30,
      bio: "Full-stack developer bridging the gap between robust APIs and fluid frontends.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150"
    },
    {
      name: "Sophia Martinez",
      age: 27,
      bio: "Data scientist exploring machine learning models and data visualization.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150"
    },
    {
      name: "Liam O'Connor",
      age: 32,
      bio: "DevOps specialist keeping pipelines green and servers running smoothly.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150"
    },
    {
      name: "Aisha Patel",
      age: 26,
      bio: "Mobile app developer crafting cross-platform experiences with React Native.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
    },
    {
      name: "James Wilson",
      age: 41,
      bio: "Engineering manager leading high-performing teams to deliver impact.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150"
    },
    {
      name: "Chloe Kim",
      age: 24,
      bio: "Junior developer eager to learn new technologies and contribute to open source.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150"
    },
    {
      name: "Lucas Vance",
      age: 35,
      bio: "Cybersecurity analyst protecting infrastructure from modern threats.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150"
    },
    {
      name: "Zoe Taylor",
      age: 29,
      bio: "Product manager turning user feedback into feature roadmaps.",
      image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150"
    },
    {
      name: "Noah Brooks",
      age: 38,
      bio: "Software architect designing resilient systems and mentoring developers.",
      image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150"
    }
  ];

  return (
    <div style={styles.appContainer}>
      <h1 style={styles.headerTitle}>Team Profiles</h1>
      <div style={styles.gridContainer}>
        {profiles.map((profile, index) => (
          <ProfileCard
            key={index}
            name={profile.name}
            age={profile.age}
            bio={profile.bio}
            image={profile.image}
          />
        ))}
      </div>
    </div>
  );
}

// 3. Inline CSS Styles Object
const styles = {
  appContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f9fafb",
    minHeight: "100vh",
  },
  headerTitle: {
    textAlign: "center",
    marginBottom: "40px",
    color: "#1f2937",
    fontSize: "2.5rem",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)", // 4 columns per line (4 x 3 lines = 12 profiles)
    gap: "24px",
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "24px",
    textAlign: "center",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  image: {
    width: "90px",
    height: "90px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "16px",
    border: "3px solid #3b82f6",
  },
  name: {
    margin: "0 0 8px 0",
    fontSize: "1.25rem",
    color: "#111827",
  },
  age: {
    margin: "0 0 12px 0",
    fontSize: "0.9rem",
    color: "#6b7280",
    fontWeight: "600",
  },
  bio: {
    margin: "0",
    fontSize: "0.95rem",
    color: "#4b5563",
    lineHeight: "1.5",
  },
};
