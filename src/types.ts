/**
 * THE WEALTHY CHURCH INTERNATIONAL - CMS Types
 */

export type UserRole = 'super_admin' | 'editor' | 'media';

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  title?: string;
  photoURL?: string;
  lastLogin?: string;
}

export interface ImageAsset {
  url: string;
  alt?: string;
  caption?: string;
  storagePath?: string;
}

// 1. Homepage Sections Configuration
export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  order: number;
  active: boolean;
}

export interface WelcomeSectionData {
  pastorName: string;
  pastorTitle: string;
  pastorPhoto: string;
  welcomeHeading: string;
  welcomeSubheading: string;
  welcomeMessage: string;
  signatureText?: string;
  active: boolean;
}

export interface ThemeScriptureData {
  verse: string;
  reference: string;
  translation: string;
  commentary: string;
  backgroundImage: string;
  yearTheme: string;
  active: boolean;
}

export interface VisionMissionData {
  visionHeading: string;
  visionText: string;
  missionHeading: string;
  missionText: string;
  coreValues: { title: string; description: string; icon?: string }[];
  active: boolean;
}

export interface SectionHeader {
  heading: string;
  subheading: string;
  badge?: string;
  active: boolean;
}

export interface GivingSectionData {
  heading: string;
  subheading: string;
  scriptureVerse: string;
  scriptureRef: string;
  bankDetails: { bankName: string; accountNumber: string; accountName: string; swiftCode?: string }[];
  mobileMoney: { provider: 'MTN Mobile Money' | 'Orange Money' | 'Other'; phone: string; name: string }[];
  onlineGivingUrl?: string;
  givingInstructions: string;
  active: boolean;
}

export interface ContactSectionData {
  heading: string;
  subheading: string;
  churchName: string;
  seniorPastor: string;
  streetAddress: string;
  city: string;
  region: string;
  country: string;
  phone1: string;
  phone2?: string;
  email: string;
  whatsappNumber?: string;
  googleMapsEmbedUrl: string;
  active: boolean;
}

export interface HomepageConfig {
  heroSlider: { slides: HeroSlide[]; active: boolean };
  welcomeSection: WelcomeSectionData;
  themeScripture: ThemeScriptureData;
  visionMission: VisionMissionData;
  ministriesPreview: SectionHeader & { limit: number };
  latestSermons: SectionHeader & { limit: number };
  liveStreamSection: SectionHeader & { customCallout: string; showPreview: boolean };
  upcomingEvents: SectionHeader & { limit: number };
  todayDevotional: SectionHeader & { showPrayer: boolean };
  galleryPreview: SectionHeader & { limit: number };
  givingSection: GivingSectionData;
  contactSection: ContactSectionData;
  socialMediaSection: SectionHeader;
  footerSection: { copyrightText: string; disclaimer: string; showNewsletter: boolean; active: boolean };
}

// 2. Daily Devotionals
export interface DailyDevotional {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  scripturePassage: string;
  scriptureText: string;
  content: string; // Markdown / HTML text
  prayerPoint: string;
  confession: string;
  author: string;
  imageUrl?: string;
  status: 'draft' | 'published';
  isFeatured: boolean;
  viewsCount?: number;
  createdAt: string;
  updatedAt: string;
}

// 3. Sermons
export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  seriesName?: string;
  date: string; // YYYY-MM-DD
  videoUrl?: string; // YouTube / Vimeo link
  youtubeId?: string;
  audioUrl?: string;
  scriptureReference: string;
  description: string;
  notesPdfUrl?: string;
  thumbnailUrl?: string;
  duration?: string;
  status: 'draft' | 'published';
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

// 4. Church Events
export interface ChurchEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime?: string;
  location: string;
  venueType: 'In-Person' | 'Online' | 'Hybrid';
  description: string;
  category: 'Conference' | 'Service' | 'Outreach' | 'Youth' | 'Prayer' | 'Special';
  registrationRequired: boolean;
  registrationUrl?: string;
  imageUrl?: string;
  status: 'draft' | 'published';
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

// 5. Ministries
export interface Ministry {
  id: string;
  name: string;
  leaderName: string;
  leaderTitle?: string;
  leaderPhoto?: string;
  meetingSchedule: string;
  description: string;
  activities: string[];
  contactEmail?: string;
  contactPhone?: string;
  imageUrl?: string;
  status: 'active' | 'inactive';
  isFeatured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

// 6. Gallery
export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  category: 'Worship' | 'Conferences' | 'Outreach' | 'Youth' | 'Leadership' | 'Events';
  tags: string[];
  caption?: string;
  uploadedBy: string;
  createdAt: string;
}

// 7. Live Stream Configuration
export interface LiveStreamConfig {
  id?: string;
  youtubeUrl: string;
  youtubeVideoId: string;
  title: string;
  description: string;
  isLive: boolean;
  scheduledStartTime?: string;
  backupStreamUrl?: string;
  announcementBanner: {
    enabled: boolean;
    text: string;
    ctaText?: string;
    ctaUrl?: string;
  };
  updatedAt: string;
}

// 8. Social Media Links
export type SocialPlatform = 'Facebook' | 'YouTube' | 'Instagram' | 'TikTok' | 'X' | 'LinkedIn' | 'WhatsApp' | 'Telegram';

export type DisplayLocation = 'header' | 'footer' | 'homepage' | 'contact_page';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
  handle?: string;
  enabled: boolean;
  order: number;
  locations: DisplayLocation[];
}

// 9. Website Settings
export interface ServiceTime {
  id: string;
  day: string;
  name: string;
  time: string;
  location: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  order: number;
  isExternal?: boolean;
}

export interface WebsiteSettings {
  logoUrl: string;
  faviconUrl: string;
  churchName: string;
  tagline: string;
  seniorPastor: string;
  brandColors: {
    primary: string; // #5A2675
    secondary: string; // #FFFFFF
    accent: string; // #D4AF37
    background: string;
    text: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
  };
  contactInfo: {
    street: string;
    city: string;
    region: string;
    country: string;
    postalCode?: string;
    phonePrimary: string;
    phoneSecondary?: string;
    email: string;
    whatsappNumber: string;
    googleMapsEmbedUrl: string;
  };
  serviceTimes: ServiceTime[];
  navigation: NavigationItem[];
  footer: {
    aboutText: string;
    quickLinks: { label: string; url: string }[];
    copyright: string;
  };
  seoDefaults: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    ogImageUrl: string;
  };
  analytics: {
    measurementId?: string;
    enabled: boolean;
  };
  updatedAt: string;
}

// 10. Contact Messages
export interface ContactMessage {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'archived';
  internalNotes?: string;
  submittedAt: string;
}

// Global Search item union
export interface SearchItem {
  id: string;
  type: 'sermon' | 'event' | 'ministry' | 'devotional';
  title: string;
  subtitle: string;
  date?: string;
  category?: string;
  url: string;
  snippet: string;
}
