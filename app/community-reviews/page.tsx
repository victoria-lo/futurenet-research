'use client';

import { Literata } from "next/font/google";
import { useState } from "react";
import Link from "next/link";
import styles from "./community-reviews.module.css";

const kindleLike = Literata({ subsets: ["latin"], weight: ["400", "600"] });

interface Website {
  id: string;
  name: string;
  url: string;
  description: string;
  recommendedAge: { min: number; max: number };
}

interface Rating {
  violence: number;
  sexualContent: number;
  language: number;
  substances: number;
  positiveMessages: number;
  positiveRoleModels: number;
  diverseRepresentations: number;
  educationalValue: number;
}

// Sample websites data
const websites: Website[] = [
  {
    id: "pbskids",
    name: "PBS Kids",
    url: "https://pbskids.org",
    description: "Educational games and videos for young children",
    recommendedAge: { min: 2, max: 8 }
  },
  {
    id: "nationalgeographic-kids",
    name: "National Geographic Kids",
    url: "https://kids.nationalgeographic.com",
    description: "Science, nature, and geography content for children",
    recommendedAge: { min: 6, max: 14 }
  },
  {
    id: "scratch",
    name: "Scratch",
    url: "https://scratch.mit.edu",
    description: "Learn to code through creative projects",
    recommendedAge: { min: 8, max: 16 }
  },
  {
    id: "khan-academy",
    name: "Khan Academy",
    url: "https://www.khanacademy.org",
    description: "Free online courses and lessons",
    recommendedAge: { min: 5, max: 18 }
  },
  {
    id: "duolingo",
    name: "Duolingo",
    url: "https://www.duolingo.com",
    description: "Language learning platform",
    recommendedAge: { min: 7, max: 18 }
  },
  {
    id: "youtube-kids",
    name: "YouTube Kids",
    url: "https://www.youtubekids.com",
    description: "Kid-friendly videos and content",
    recommendedAge: { min: 3, max: 12 }
  },
  {
    id: "coolmath-games",
    name: "Coolmath Games",
    url: "https://www.coolmathgames.com",
    description: "Logic games and brain training",
    recommendedAge: { min: 8, max: 14 }
  },
  {
    id: "nasa-kids-club",
    name: "NASA Kids' Club",
    url: "https://www.nasa.gov/kidsclub",
    description: "Space and science activities",
    recommendedAge: { min: 8, max: 13 }
  }
];

const criteria = [
  { key: "violence", label: "Violence & Scariness" },
  { key: "sexualContent", label: "Sex, Romance & Nudity" },
  { key: "language", label: "Language" },
  { key: "substances", label: "Drinking, Drugs, Smoking" },
  { key: "positiveMessages", label: "Positive Messages" },
  { key: "positiveRoleModels", label: "Positive Role Models" },
  { key: "diverseRepresentations", label: "Diverse Representations" },
  { key: "educationalValue", label: "Educational Value" }
];

export default function CommunityReviewsPage() {
  const [childAge, setChildAge] = useState<number | null>(null);
  const [selectedWebsite, setSelectedWebsite] = useState<Website | null>(null);
  const [currentRating, setCurrentRating] = useState<Rating>({
    violence: 0,
    sexualContent: 0,
    language: 0,
    substances: 0,
    positiveMessages: 0,
    positiveRoleModels: 0,
    diverseRepresentations: 0,
    educationalValue: 0
  });
  const [hoveredRating, setHoveredRating] = useState<{ criterion: string; value: number } | null>(null);

  const filteredWebsites = childAge
    ? websites.filter(
        (site) => childAge >= site.recommendedAge.min && childAge <= site.recommendedAge.max
      )
    : [];

  const handleAgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleRatingChange = (criterionKey: string, value: number) => {
    setCurrentRating((prev) => ({
      ...prev,
      [criterionKey]: value
    }));
  };

  const handleSubmitReview = () => {
    // Check if all criteria have been rated
    const hasUnratedCriteria = Object.values(currentRating).some(rating => rating === 0);
    if (hasUnratedCriteria) {
      alert('Please rate all criteria before submitting.');
      return;
    }
    
    // Here you would typically send this to a backend
    alert(`Review submitted for ${selectedWebsite?.name}!\n\nRatings:\n${JSON.stringify(currentRating, null, 2)}`);
    setSelectedWebsite(null);
    setCurrentRating({
      violence: 0,
      sexualContent: 0,
      language: 0,
      substances: 0,
      positiveMessages: 0,
      positiveRoleModels: 0,
      diverseRepresentations: 0,
      educationalValue: 0
    });
  };

  const getRatingLabel = (value: number): string => {
    if (value === 0) return "Not rated";
    if (value === 1) return "Not Present";
    if (value === 2) return "Slightly Present";
    if (value === 3) return "Moderately Present";
    if (value === 4) return "Very Present";
    if (value === 5) return "Extremely Present";
    return "Not rated";
  };

  const StarRating = ({ criterionKey, value }: { criterionKey: string; value: number }) => {
    const stars = [1, 2, 3, 4, 5];
    const hovered = hoveredRating?.criterion === criterionKey ? hoveredRating.value : null;
    const displayValue = hovered !== null ? hovered : value;

    return (
      <div className={styles.starRating}>
        {stars.map((star) => (
          <button
            key={star}
            type="button"
            className={`${styles.star} ${star <= displayValue ? styles.starFilled : styles.starEmpty}`}
            onClick={() => handleRatingChange(criterionKey, star)}
            onMouseEnter={() => setHoveredRating({ criterion: criterionKey, value: star })}
            onMouseLeave={() => setHoveredRating(null)}
            aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
          >
            ★
          </button>
        ))}
      </div>
    );
  };

  return (
    <main className={`${kindleLike.className} ${styles.page}`}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Community Reviews</h1>
          <p className={styles.subtitle}>
            Help other parents by sharing your experience with websites your children use
          </p>
          <Link href="/" className={styles.backLink}>← Back to Home</Link>
        </div>
      </section>

      {/* Age Selection Section */}
      {!selectedWebsite && (
        <section className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>Parents and caregivers, find websites by age.</h2>
            <p className={styles.sectionSubtitle}>How old is your kid?</p>
            
            <form onSubmit={handleAgeSubmit} className={styles.ageForm}>
              <div className={styles.ageInputGroup}>
                <input
                  type="number"
                  min="1"
                  max="18"
                  value={childAge || ""}
                  onChange={(e) => setChildAge(e.target.value ? parseInt(e.target.value) : null)}
                  placeholder="Enter age (1-18)"
                  className={styles.ageInput}
                  aria-label="Child's age"
                />
                <span className={styles.ageLabel}>years old</span>
              </div>
            </form>

            {childAge && (
              <div className={styles.resultsSection}>
                <h3 className={styles.resultsTitle}>
                  Websites for {childAge}-year-olds ({filteredWebsites.length} found)
                </h3>
                
                {filteredWebsites.length === 0 ? (
                  <p className={styles.noResults}>
                    No websites found for this age. Try a different age range.
                  </p>
                ) : (
                  <div className={styles.websiteGrid}>
                    {filteredWebsites.map((website) => (
                      <div key={website.id} className={styles.websiteCard}>
                        <h4 className={styles.websiteName}>{website.name}</h4>
                        <p className={styles.websiteUrl}>{website.url}</p>
                        <p className={styles.websiteDescription}>{website.description}</p>
                        <p className={styles.websiteAge}>
                          Ages {website.recommendedAge.min}-{website.recommendedAge.max}
                        </p>
                        <button
                          onClick={() => setSelectedWebsite(website)}
                          className={styles.rateButton}
                        >
                          Rate This Website
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Rating Interface */}
      {selectedWebsite && (
        <section className={styles.section} style={{ background: 'rgba(0,0,0,0.02)' }}>
          <div className={styles.container}>
            <button
              onClick={() => setSelectedWebsite(null)}
              className={styles.backButton}
            >
              ← Back to websites
            </button>

            <h2 className={styles.ratingTitle}>Rate: {selectedWebsite.name}</h2>
            <p className={styles.ratingUrl}>{selectedWebsite.url}</p>

            <div className={styles.criteriaContainer}>
              {criteria.map((criterion) => {
                const key = criterion.key as keyof Rating;
                const value = currentRating[key];
                
                return (
                  <div key={criterion.key} className={styles.criterionBlock}>
                    <div className={styles.criterionHeader}>
                      <h3 className={styles.criterionLabel}>{criterion.label}</h3>
                      <span className={styles.criterionValue}>
                        {getRatingLabel(value)}
                      </span>
                    </div>

                    <div className={styles.ratingContainer}>
                      <StarRating criterionKey={criterion.key} value={value} />
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleSubmitReview}
              className={styles.submitButton}
            >
              Submit Review
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
