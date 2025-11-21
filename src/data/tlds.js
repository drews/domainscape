// Comprehensive list of top-level domains with semantic categorization
export const tldData = [
  // Generic TLDs
  { tld: 'com', category: 'commercial', description: 'Commercial' },
  { tld: 'org', category: 'organization', description: 'Organization' },
  { tld: 'net', category: 'network', description: 'Network' },
  { tld: 'edu', category: 'education', description: 'Education' },
  { tld: 'gov', category: 'government', description: 'Government' },
  { tld: 'mil', category: 'military', description: 'Military' },
  { tld: 'int', category: 'international', description: 'International' },

  // New generic TLDs - Tech & Innovation
  { tld: 'tech', category: 'technology', description: 'Technology' },
  { tld: 'app', category: 'technology', description: 'Applications' },
  { tld: 'dev', category: 'technology', description: 'Developers' },
  { tld: 'ai', category: 'technology', description: 'Artificial Intelligence' },
  { tld: 'io', category: 'technology', description: 'Input/Output' },
  { tld: 'cloud', category: 'technology', description: 'Cloud Computing' },
  { tld: 'digital', category: 'technology', description: 'Digital Services' },
  { tld: 'online', category: 'technology', description: 'Online Presence' },
  { tld: 'web', category: 'technology', description: 'Web Services' },
  { tld: 'site', category: 'technology', description: 'Website' },
  { tld: 'blog', category: 'technology', description: 'Blogging' },
  { tld: 'codes', category: 'technology', description: 'Programming' },
  { tld: 'software', category: 'technology', description: 'Software' },

  // Business & Finance
  { tld: 'business', category: 'commercial', description: 'Business' },
  { tld: 'company', category: 'commercial', description: 'Company' },
  { tld: 'store', category: 'commercial', description: 'E-commerce Store' },
  { tld: 'shop', category: 'commercial', description: 'Shopping' },
  { tld: 'market', category: 'commercial', description: 'Marketplace' },
  { tld: 'bank', category: 'finance', description: 'Banking' },
  { tld: 'finance', category: 'finance', description: 'Financial Services' },
  { tld: 'money', category: 'finance', description: 'Money Management' },
  { tld: 'credit', category: 'finance', description: 'Credit Services' },
  { tld: 'loan', category: 'finance', description: 'Lending' },
  { tld: 'ventures', category: 'commercial', description: 'Business Ventures' },

  // Media & Entertainment
  { tld: 'media', category: 'media', description: 'Media' },
  { tld: 'news', category: 'media', description: 'News' },
  { tld: 'video', category: 'media', description: 'Video Content' },
  { tld: 'music', category: 'media', description: 'Music' },
  { tld: 'film', category: 'media', description: 'Film Industry' },
  { tld: 'photo', category: 'media', description: 'Photography' },
  { tld: 'art', category: 'creative', description: 'Art' },
  { tld: 'gallery', category: 'creative', description: 'Art Gallery' },
  { tld: 'design', category: 'creative', description: 'Design' },
  { tld: 'studio', category: 'creative', description: 'Creative Studio' },
  { tld: 'graphics', category: 'creative', description: 'Graphics' },

  // Lifestyle & Community
  { tld: 'life', category: 'lifestyle', description: 'Lifestyle' },
  { tld: 'style', category: 'lifestyle', description: 'Fashion & Style' },
  { tld: 'health', category: 'health', description: 'Healthcare' },
  { tld: 'fitness', category: 'health', description: 'Fitness' },
  { tld: 'diet', category: 'health', description: 'Diet & Nutrition' },
  { tld: 'wellness', category: 'health', description: 'Wellness' },
  { tld: 'social', category: 'community', description: 'Social Networks' },
  { tld: 'community', category: 'community', description: 'Community' },
  { tld: 'group', category: 'community', description: 'Groups' },
  { tld: 'club', category: 'community', description: 'Clubs' },
  { tld: 'team', category: 'community', description: 'Teams' },

  // Professional & Services
  { tld: 'pro', category: 'professional', description: 'Professional' },
  { tld: 'services', category: 'professional', description: 'Services' },
  { tld: 'consulting', category: 'professional', description: 'Consulting' },
  { tld: 'legal', category: 'professional', description: 'Legal Services' },
  { tld: 'law', category: 'professional', description: 'Law Firms' },
  { tld: 'attorney', category: 'professional', description: 'Attorneys' },
  { tld: 'accountant', category: 'professional', description: 'Accounting' },
  { tld: 'engineer', category: 'professional', description: 'Engineering' },
  { tld: 'construction', category: 'professional', description: 'Construction' },

  // Real Estate & Property
  { tld: 'realestate', category: 'property', description: 'Real Estate' },
  { tld: 'property', category: 'property', description: 'Property' },
  { tld: 'homes', category: 'property', description: 'Homes' },
  { tld: 'house', category: 'property', description: 'Housing' },
  { tld: 'apartments', category: 'property', description: 'Apartments' },
  { tld: 'land', category: 'property', description: 'Land' },

  // Education & Research
  { tld: 'academy', category: 'education', description: 'Academy' },
  { tld: 'school', category: 'education', description: 'Schools' },
  { tld: 'university', category: 'education', description: 'Universities' },
  { tld: 'college', category: 'education', description: 'Colleges' },
  { tld: 'training', category: 'education', description: 'Training' },
  { tld: 'courses', category: 'education', description: 'Online Courses' },
  { tld: 'science', category: 'research', description: 'Science' },
  { tld: 'research', category: 'research', description: 'Research' },

  // Travel & Tourism
  { tld: 'travel', category: 'travel', description: 'Travel' },
  { tld: 'tourism', category: 'travel', description: 'Tourism' },
  { tld: 'hotel', category: 'travel', description: 'Hotels' },
  { tld: 'flights', category: 'travel', description: 'Flights' },
  { tld: 'vacations', category: 'travel', description: 'Vacations' },
  { tld: 'holiday', category: 'travel', description: 'Holidays' },
  { tld: 'cruise', category: 'travel', description: 'Cruises' },

  // Food & Beverage
  { tld: 'food', category: 'food', description: 'Food' },
  { tld: 'restaurant', category: 'food', description: 'Restaurants' },
  { tld: 'cafe', category: 'food', description: 'Cafes' },
  { tld: 'pizza', category: 'food', description: 'Pizza' },
  { tld: 'cooking', category: 'food', description: 'Cooking' },
  { tld: 'recipes', category: 'food', description: 'Recipes' },
  { tld: 'wine', category: 'food', description: 'Wine' },
  { tld: 'beer', category: 'food', description: 'Beer' },

  // Sports & Recreation
  { tld: 'sports', category: 'sports', description: 'Sports' },
  { tld: 'football', category: 'sports', description: 'Football' },
  { tld: 'soccer', category: 'sports', description: 'Soccer' },
  { tld: 'golf', category: 'sports', description: 'Golf' },
  { tld: 'games', category: 'entertainment', description: 'Games' },
  { tld: 'play', category: 'entertainment', description: 'Play' },
  { tld: 'toys', category: 'entertainment', description: 'Toys' },

  // Geographic & Cultural
  { tld: 'city', category: 'geographic', description: 'Cities' },
  { tld: 'town', category: 'geographic', description: 'Towns' },
  { tld: 'world', category: 'geographic', description: 'Global' },
  { tld: 'global', category: 'geographic', description: 'International' },
  { tld: 'international', category: 'geographic', description: 'International' },

  // Short/Generic
  { tld: 'info', category: 'generic', description: 'Information' },
  { tld: 'biz', category: 'generic', description: 'Business' },
  { tld: 'name', category: 'generic', description: 'Personal Names' },
  { tld: 'me', category: 'personal', description: 'Personal' },
  { tld: 'co', category: 'generic', description: 'Company' },
  { tld: 'tv', category: 'media', description: 'Television' },
  { tld: 'cc', category: 'generic', description: 'Creative Commons' },

  // Specialty/Niche
  { tld: 'email', category: 'technology', description: 'Email Services' },
  { tld: 'chat', category: 'technology', description: 'Chat Services' },
  { tld: 'link', category: 'technology', description: 'Links' },
  { tld: 'download', category: 'technology', description: 'Downloads' },
  { tld: 'events', category: 'community', description: 'Events' },
  { tld: 'wedding', category: 'lifestyle', description: 'Weddings' },
  { tld: 'dating', category: 'lifestyle', description: 'Dating' },
  { tld: 'family', category: 'lifestyle', description: 'Family' },
  { tld: 'baby', category: 'lifestyle', description: 'Baby & Parenting' },
  { tld: 'pet', category: 'lifestyle', description: 'Pets' },
  { tld: 'dog', category: 'lifestyle', description: 'Dogs' },
  { tld: 'vet', category: 'professional', description: 'Veterinary' },

  // Automotive
  { tld: 'auto', category: 'automotive', description: 'Automotive' },
  { tld: 'car', category: 'automotive', description: 'Cars' },
  { tld: 'cars', category: 'automotive', description: 'Automobiles' },
  { tld: 'bike', category: 'automotive', description: 'Motorcycles' },

  // Luxury & Premium
  { tld: 'luxury', category: 'luxury', description: 'Luxury Goods' },
  { tld: 'diamonds', category: 'luxury', description: 'Diamonds' },
  { tld: 'jewelry', category: 'luxury', description: 'Jewelry' },
  { tld: 'fashion', category: 'luxury', description: 'Fashion' },

  // Country Code TLDs (selection)
  { tld: 'us', category: 'country', description: 'United States' },
  { tld: 'uk', category: 'country', description: 'United Kingdom' },
  { tld: 'de', category: 'country', description: 'Germany' },
  { tld: 'fr', category: 'country', description: 'France' },
  { tld: 'jp', category: 'country', description: 'Japan' },
  { tld: 'cn', category: 'country', description: 'China' },
  { tld: 'in', category: 'country', description: 'India' },
  { tld: 'br', category: 'country', description: 'Brazil' },
  { tld: 'ca', category: 'country', description: 'Canada' },
  { tld: 'au', category: 'country', description: 'Australia' },
];
