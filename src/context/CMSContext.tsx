/**
 * Central Content Management System (CMS) Context
 * THE WEALTHY CHURCH INTERNATIONAL
 * Integrates Firestore collections & local fallback storage engine
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  HomepageConfig,
  DailyDevotional,
  Sermon,
  ChurchEvent,
  Ministry,
  GalleryItem,
  LiveStreamConfig,
  SocialLink,
  WebsiteSettings,
  ContactMessage,
  SearchItem,
} from '../types';
import {
  INITIAL_HOMEPAGE_CONFIG,
  INITIAL_DEVOTIONALS,
  INITIAL_SERMONS,
  INITIAL_EVENTS,
  INITIAL_MINISTRIES,
  INITIAL_GALLERY,
  INITIAL_LIVESTREAM_CONFIG,
  INITIAL_SOCIAL_LINKS,
  INITIAL_WEBSITE_SETTINGS,
  INITIAL_CONTACT_MESSAGES,
} from '../lib/initialData';
import { db, isRealFirebase, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
} from 'firebase/firestore';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
}

interface CMSContextType {
  // Collections
  homepage: HomepageConfig;
  devotionals: DailyDevotional[];
  sermons: Sermon[];
  events: ChurchEvent[];
  ministries: Ministry[];
  gallery: GalleryItem[];
  liveStream: LiveStreamConfig;
  socialLinks: SocialLink[];
  settings: WebsiteSettings;
  contactMessages: ContactMessage[];

  // Toast notifications
  toasts: ToastMessage[];
  addToast: (type: ToastMessage['type'], title: string, message?: string) => void;
  removeToast: (id: string) => void;

  // Homepage CRUD
  updateHomepageSection: <K extends keyof HomepageConfig>(
    sectionKey: K,
    data: HomepageConfig[K]
  ) => Promise<void>;

  // Devotionals CRUD
  saveDevotional: (devotional: Partial<DailyDevotional>) => Promise<void>;
  addDevotional: (devotional: Omit<DailyDevotional, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateDevotional: (id: string, devotional: Partial<DailyDevotional>) => Promise<void>;
  deleteDevotional: (id: string) => Promise<void>;
  toggleDevotionalPublish: (id: string) => Promise<void>;
  toggleDevotionalFeatured: (id: string) => Promise<void>;

  // Sermons CRUD
  saveSermon: (sermon: Partial<Sermon>) => Promise<void>;
  addSermon: (sermon: Omit<Sermon, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateSermon: (id: string, sermon: Partial<Sermon>) => Promise<void>;
  deleteSermon: (id: string) => Promise<void>;
  toggleSermonPublish: (id: string) => Promise<void>;
  toggleSermonFeatured: (id: string) => Promise<void>;

  // Events CRUD
  saveEvent: (event: Partial<ChurchEvent>) => Promise<void>;
  addEvent: (event: Omit<ChurchEvent, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateEvent: (id: string, event: Partial<ChurchEvent>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  toggleEventPublish: (id: string) => Promise<void>;
  toggleEventFeatured: (id: string) => Promise<void>;

  // Ministries CRUD
  saveMinistry: (ministry: Partial<Ministry>) => Promise<void>;
  addMinistry: (ministry: Omit<Ministry, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateMinistry: (id: string, ministry: Partial<Ministry>) => Promise<void>;
  deleteMinistry: (id: string) => Promise<void>;
  toggleMinistryStatus: (id: string) => Promise<void>;
  reorderMinistries: (newOrder: Ministry[]) => Promise<void>;

  // Gallery CRUD
  addGalleryItem: (item: Partial<GalleryItem>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;

  // Live Stream CRUD
  updateLiveStreamConfig: (config: Partial<LiveStreamConfig>) => Promise<void>;

  // Social Links CRUD
  saveSocialLink: (link: Partial<SocialLink>) => Promise<void>;
  updateSocialLinksList: (links: SocialLink[]) => Promise<void>;
  deleteSocialLink: (id: string) => Promise<void>;
  toggleSocialLinkStatus: (id: string) => Promise<void>;
  reorderSocialLinks: (links: SocialLink[]) => Promise<void>;

  // Website Settings CRUD
  updateWebsiteSettings: (newSettings: Partial<WebsiteSettings>) => Promise<void>;

  // Contact Inbox CRUD
  submitContactForm: (form: Omit<ContactMessage, 'id' | 'status' | 'submittedAt'>) => Promise<void>;
  updateContactMessage: (id: string, updates: Partial<ContactMessage>) => Promise<void>;
  updateContactMessageStatus: (id: string, status: ContactMessage['status']) => Promise<void>;
  updateContactMessageNotes: (id: string, notes: string) => Promise<void>;
  deleteContactMessage: (id: string) => Promise<void>;

  // Global Search
  searchContent: (query: string) => SearchItem[];
  resetToDefaultSeedData: () => void;
}

const STORAGE_PREFIX = 'wealthy_church_cms_v2_';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(STORAGE_PREFIX + key);
    return data ? JSON.parse(data) : fallback;
  } catch (e) {
    console.error(e);
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error(e);
  }
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // State
  const [homepage, setHomepage] = useState<HomepageConfig>(() =>
    loadFromStorage('homepage', INITIAL_HOMEPAGE_CONFIG)
  );
  const [devotionals, setDevotionals] = useState<DailyDevotional[]>(() =>
    loadFromStorage('devotionals', INITIAL_DEVOTIONALS)
  );
  const [sermons, setSermons] = useState<Sermon[]>(() =>
    loadFromStorage('sermons', INITIAL_SERMONS)
  );
  const [events, setEvents] = useState<ChurchEvent[]>(() =>
    loadFromStorage('events', INITIAL_EVENTS)
  );
  const [ministries, setMinistries] = useState<Ministry[]>(() =>
    loadFromStorage('ministries', INITIAL_MINISTRIES)
  );
  const [gallery, setGallery] = useState<GalleryItem[]>(() =>
    loadFromStorage('gallery', INITIAL_GALLERY)
  );
  const [liveStream, setLiveStream] = useState<LiveStreamConfig>(() =>
    loadFromStorage('livestream', INITIAL_LIVESTREAM_CONFIG)
  );
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(() =>
    loadFromStorage('social', INITIAL_SOCIAL_LINKS)
  );
  const [settings, setSettings] = useState<WebsiteSettings>(() =>
    loadFromStorage('settings', INITIAL_WEBSITE_SETTINGS)
  );
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() =>
    loadFromStorage('messages', INITIAL_CONTACT_MESSAGES)
  );

  // Sync to local storage
  useEffect(() => saveToStorage('homepage', homepage), [homepage]);
  useEffect(() => saveToStorage('devotionals', devotionals), [devotionals]);
  useEffect(() => saveToStorage('sermons', sermons), [sermons]);
  useEffect(() => saveToStorage('events', events), [events]);
  useEffect(() => saveToStorage('ministries', ministries), [ministries]);
  useEffect(() => saveToStorage('gallery', gallery), [gallery]);
  useEffect(() => saveToStorage('livestream', liveStream), [liveStream]);
  useEffect(() => saveToStorage('social', socialLinks), [socialLinks]);
  useEffect(() => saveToStorage('settings', settings), [settings]);
  useEffect(() => saveToStorage('messages', contactMessages), [contactMessages]);

  // Real Firestore Synchronization if DB initialized
  useEffect(() => {
    if (db && isRealFirebase) {
      const unsubs: (() => void)[] = [];

      try {
        const devUnsub = onSnapshot(
          collection(db, 'devotionals'),
          (snap) => {
            if (!snap.empty) {
              const items = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as DailyDevotional));
              setDevotionals(items);
            }
          },
          (err) => handleFirestoreError(err, OperationType.LIST, 'devotionals')
        );
        unsubs.push(devUnsub);

        const sermonUnsub = onSnapshot(
          collection(db, 'sermons'),
          (snap) => {
            if (!snap.empty) {
              const items = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Sermon));
              setSermons(items);
            }
          },
          (err) => handleFirestoreError(err, OperationType.LIST, 'sermons')
        );
        unsubs.push(sermonUnsub);
      } catch (e) {
        console.warn('Firestore snapshot error:', e);
      }

      return () => unsubs.forEach((fn) => fn());
    }
  }, []);

  // Toast Helpers
  const addToast = (type: ToastMessage['type'], title: string, message?: string) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 1. Homepage Management
  const updateHomepageSection = async <K extends keyof HomepageConfig>(
    sectionKey: K,
    data: HomepageConfig[K]
  ) => {
    try {
      const updated = { ...homepage, [sectionKey]: data };
      setHomepage(updated);

      if (db && isRealFirebase) {
        await setDoc(doc(db, 'homepage', sectionKey as string), data as any, { merge: true });
      }
      addToast('success', 'Homepage Updated', `Section "${String(sectionKey)}" has been saved.`);
    } catch (e: any) {
      addToast('error', 'Save Failed', e.message);
    }
  };

  // 2. Devotionals CRUD
  const saveDevotional = async (data: Partial<DailyDevotional>) => {
    try {
      const now = new Date().toISOString();
      let updated: DailyDevotional[];
      let targetItem: DailyDevotional;

      if (data.id) {
        targetItem = {
          ...(devotionals.find((d) => d.id === data.id) || (data as DailyDevotional)),
          ...data,
          updatedAt: now,
        } as DailyDevotional;
        updated = devotionals.map((d) => (d.id === data.id ? targetItem : d));
      } else {
        const newId = 'dev-' + Date.now();
        targetItem = {
          id: newId,
          title: data.title || 'Untitled Devotional',
          date: data.date || now.split('T')[0],
          scripturePassage: data.scripturePassage || 'Jeremiah 29:11',
          scriptureText: data.scriptureText || '',
          content: data.content || '',
          prayerPoint: data.prayerPoint || '',
          confession: data.confession || '',
          author: data.author || 'Apostle Walter Epie',
          imageUrl: data.imageUrl || '',
          status: data.status || 'published',
          isFeatured: data.isFeatured || false,
          viewsCount: 0,
          createdAt: now,
          updatedAt: now,
        };
        updated = [targetItem, ...devotionals];
      }

      setDevotionals(updated);

      if (db && isRealFirebase) {
        await setDoc(doc(db, 'devotionals', targetItem.id), targetItem);
      }

      addToast('success', 'Devotional Saved', `"${targetItem.title}" saved successfully.`);
    } catch (e: any) {
      addToast('error', 'Error Saving Devotional', e.message);
    }
  };

  const deleteDevotional = async (id: string) => {
    try {
      const target = devotionals.find((d) => d.id === id);
      setDevotionals((prev) => prev.filter((d) => d.id !== id));

      if (db && isRealFirebase) {
        await deleteDoc(doc(db, 'devotionals', id));
      }
      addToast('warning', 'Devotional Deleted', target?.title || id);
    } catch (e: any) {
      addToast('error', 'Delete Failed', e.message);
    }
  };

  const toggleDevotionalPublish = async (id: string) => {
    const target = devotionals.find((d) => d.id === id);
    if (target) {
      const newStatus = target.status === 'published' ? 'draft' : 'published';
      await saveDevotional({ id, status: newStatus });
    }
  };

  const toggleDevotionalFeatured = async (id: string) => {
    const target = devotionals.find((d) => d.id === id);
    if (target) {
      await saveDevotional({ id, isFeatured: !target.isFeatured });
    }
  };

  const addDevotional = async (data: Omit<DailyDevotional, 'id' | 'createdAt' | 'updatedAt'>) => {
    await saveDevotional(data);
  };

  const updateDevotional = async (id: string, data: Partial<DailyDevotional>) => {
    await saveDevotional({ ...data, id });
  };

  // 3. Sermons CRUD
  const saveSermon = async (data: Partial<Sermon>) => {
    try {
      const now = new Date().toISOString();
      let targetItem: Sermon;

      // Extract YouTube Video ID if youtubeUrl provided
      let youtubeId = data.youtubeId || '';
      if (data.videoUrl && !youtubeId) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = data.videoUrl.match(regExp);
        if (match && match[2].length === 11) {
          youtubeId = match[2];
        }
      }

      if (data.id) {
        targetItem = {
          ...(sermons.find((s) => s.id === data.id) || (data as Sermon)),
          ...data,
          youtubeId,
          updatedAt: now,
        } as Sermon;
        setSermons((prev) => prev.map((s) => (s.id === data.id ? targetItem : s)));
      } else {
        const newId = 'sermon-' + Date.now();
        targetItem = {
          id: newId,
          title: data.title || 'Untitled Sermon',
          speaker: data.speaker || 'Apostle Walter Epie',
          seriesName: data.seriesName || 'Glory Series',
          date: data.date || now.split('T')[0],
          videoUrl: data.videoUrl || '',
          youtubeId,
          audioUrl: data.audioUrl || '',
          scriptureReference: data.scriptureReference || 'Jeremiah 29:11',
          description: data.description || '',
          notesPdfUrl: data.notesPdfUrl || '',
          thumbnailUrl: data.thumbnailUrl || 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=800&q=80',
          duration: data.duration || '1 hr 15 mins',
          status: data.status || 'published',
          isFeatured: data.isFeatured || false,
          createdAt: now,
          updatedAt: now,
        };
        setSermons((prev) => [targetItem, ...prev]);
      }

      if (db && isRealFirebase) {
        await setDoc(doc(db, 'sermons', targetItem.id), targetItem);
      }

      addToast('success', 'Sermon Saved', `"${targetItem.title}" updated.`);
    } catch (e: any) {
      addToast('error', 'Sermon Save Error', e.message);
    }
  };

  const deleteSermon = async (id: string) => {
    const target = sermons.find((s) => s.id === id);
    setSermons((prev) => prev.filter((s) => s.id !== id));
    if (db && isRealFirebase) {
      await deleteDoc(doc(db, 'sermons', id));
    }
    addToast('warning', 'Sermon Removed', target?.title || id);
  };

  const toggleSermonPublish = async (id: string) => {
    const target = sermons.find((s) => s.id === id);
    if (target) {
      await saveSermon({ id, status: target.status === 'published' ? 'draft' : 'published' });
    }
  };

  const toggleSermonFeatured = async (id: string) => {
    const target = sermons.find((s) => s.id === id);
    if (target) {
      await saveSermon({ id, isFeatured: !target.isFeatured });
    }
  };

  const addSermon = async (data: Omit<Sermon, 'id' | 'createdAt' | 'updatedAt'>) => {
    await saveSermon(data);
  };

  const updateSermon = async (id: string, data: Partial<Sermon>) => {
    await saveSermon({ ...data, id });
  };

  // 4. Events CRUD
  const saveEvent = async (data: Partial<ChurchEvent>) => {
    try {
      const now = new Date().toISOString();
      let targetItem: ChurchEvent;

      if (data.id) {
        targetItem = {
          ...(events.find((e) => e.id === data.id) || (data as ChurchEvent)),
          ...data,
          updatedAt: now,
        } as ChurchEvent;
        setEvents((prev) => prev.map((e) => (e.id === data.id ? targetItem : e)));
      } else {
        const newId = 'event-' + Date.now();
        targetItem = {
          id: newId,
          title: data.title || 'Church Event',
          date: data.date || now.split('T')[0],
          startTime: data.startTime || '08:30',
          endTime: data.endTime || '11:30',
          location: data.location || 'Mankon Che Street, Bamenda',
          venueType: data.venueType || 'In-Person',
          description: data.description || '',
          category: data.category || 'Special',
          registrationRequired: data.registrationRequired || false,
          registrationUrl: data.registrationUrl || '',
          imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
          status: data.status || 'published',
          isFeatured: data.isFeatured || false,
          createdAt: now,
          updatedAt: now,
        };
        setEvents((prev) => [targetItem, ...prev]);
      }

      if (db && isRealFirebase) {
        await setDoc(doc(db, 'events', targetItem.id), targetItem);
      }

      addToast('success', 'Event Saved', `"${targetItem.title}" saved.`);
    } catch (e: any) {
      addToast('error', 'Event Save Error', e.message);
    }
  };

  const deleteEvent = async (id: string) => {
    const target = events.find((e) => e.id === id);
    setEvents((prev) => prev.filter((e) => e.id !== id));
    if (db && isRealFirebase) {
      await deleteDoc(doc(db, 'events', id));
    }
    addToast('warning', 'Event Deleted', target?.title || id);
  };

  const toggleEventPublish = async (id: string) => {
    const target = events.find((e) => e.id === id);
    if (target) {
      await saveEvent({ id, status: target.status === 'published' ? 'draft' : 'published' });
    }
  };

  const toggleEventFeatured = async (id: string) => {
    const target = events.find((e) => e.id === id);
    if (target) {
      await saveEvent({ id, isFeatured: !target.isFeatured });
    }
  };

  const addEvent = async (data: Omit<ChurchEvent, 'id' | 'createdAt' | 'updatedAt'>) => {
    await saveEvent(data);
  };

  const updateEvent = async (id: string, data: Partial<ChurchEvent>) => {
    await saveEvent({ ...data, id });
  };

  // 5. Ministries CRUD
  const saveMinistry = async (data: Partial<Ministry>) => {
    try {
      const now = new Date().toISOString();
      let targetItem: Ministry;

      if (data.id) {
        targetItem = {
          ...(ministries.find((m) => m.id === data.id) || (data as Ministry)),
          ...data,
          updatedAt: now,
        } as Ministry;
        setMinistries((prev) => prev.map((m) => (m.id === data.id ? targetItem : m)));
      } else {
        const newId = 'min-' + Date.now();
        targetItem = {
          id: newId,
          name: data.name || 'New Ministry',
          leaderName: data.leaderName || 'Ministry Leader',
          leaderTitle: data.leaderTitle || 'Coordinator',
          meetingSchedule: data.meetingSchedule || 'Sundays after service',
          description: data.description || '',
          activities: data.activities || [],
          contactEmail: data.contactEmail || 'ministry@wealthychurch.org',
          imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
          status: data.status || 'active',
          isFeatured: data.isFeatured || false,
          order: ministries.length + 1,
          createdAt: now,
          updatedAt: now,
        };
        setMinistries((prev) => [...prev, targetItem]);
      }

      if (db && isRealFirebase) {
        await setDoc(doc(db, 'ministries', targetItem.id), targetItem);
      }

      addToast('success', 'Ministry Saved', `"${targetItem.name}" saved.`);
    } catch (e: any) {
      addToast('error', 'Ministry Save Error', e.message);
    }
  };

  const deleteMinistry = async (id: string) => {
    const target = ministries.find((m) => m.id === id);
    setMinistries((prev) => prev.filter((m) => m.id !== id));
    if (db && isRealFirebase) {
      await deleteDoc(doc(db, 'ministries', id));
    }
    addToast('warning', 'Ministry Removed', target?.name || id);
  };

  const toggleMinistryStatus = async (id: string) => {
    const target = ministries.find((m) => m.id === id);
    if (target) {
      await saveMinistry({ id, status: target.status === 'active' ? 'inactive' : 'active' });
    }
  };

  const reorderMinistries = async (newOrder: Ministry[]) => {
    const updated = newOrder.map((item, idx) => ({ ...item, order: idx + 1 }));
    setMinistries(updated);
    addToast('info', 'Order Saved', 'Ministry order updated.');
  };

  const addMinistry = async (data: Omit<Ministry, 'id' | 'createdAt' | 'updatedAt'>) => {
    await saveMinistry(data);
  };

  const updateMinistry = async (id: string, data: Partial<Ministry>) => {
    await saveMinistry({ ...data, id });
  };

  // 6. Gallery CRUD
  const addGalleryItem = async (data: Partial<GalleryItem>) => {
    try {
      const newItem: GalleryItem = {
        id: 'gal-' + Date.now(),
        title: data.title || 'Church Media Photo',
        imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=800&q=80',
        category: data.category || 'Worship',
        tags: data.tags || ['Church', 'Bamenda'],
        caption: data.caption || '',
        uploadedBy: data.uploadedBy || 'Media Team',
        createdAt: new Date().toISOString(),
      };
      setGallery((prev) => [newItem, ...prev]);

      if (db && isRealFirebase) {
        await setDoc(doc(db, 'gallery', newItem.id), newItem);
      }
      addToast('success', 'Photo Uploaded', newItem.title);
    } catch (e: any) {
      addToast('error', 'Gallery Upload Error', e.message);
    }
  };

  const deleteGalleryItem = async (id: string) => {
    setGallery((prev) => prev.filter((g) => g.id !== id));
    if (db && isRealFirebase) {
      await deleteDoc(doc(db, 'gallery', id));
    }
    addToast('warning', 'Photo Deleted', 'Item removed from media gallery.');
  };

  // 7. Live Stream Configuration
  const updateLiveStreamConfig = async (data: Partial<LiveStreamConfig>) => {
    try {
      let youtubeVideoId = data.youtubeVideoId || liveStream.youtubeVideoId;
      if (data.youtubeUrl) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = data.youtubeUrl.match(regExp);
        if (match && match[2].length === 11) {
          youtubeVideoId = match[2];
        }
      }

      const updated: LiveStreamConfig = {
        ...liveStream,
        ...data,
        youtubeVideoId,
        updatedAt: new Date().toISOString(),
      };

      setLiveStream(updated);
      if (db && isRealFirebase) {
        await setDoc(doc(db, 'settings', 'liveStream'), updated);
      }
      addToast('success', 'Live Stream Configured', updated.isLive ? 'Stream is now LIVE!' : 'Stream configuration updated.');
    } catch (e: any) {
      addToast('error', 'Live Stream Error', e.message);
    }
  };

  // 8. Social Links CRUD
  const saveSocialLink = async (data: Partial<SocialLink>) => {
    try {
      let targetItem: SocialLink;
      if (data.id) {
        targetItem = {
          ...(socialLinks.find((s) => s.id === data.id) || (data as SocialLink)),
          ...data,
        } as SocialLink;
        setSocialLinks((prev) => prev.map((s) => (s.id === data.id ? targetItem : s)));
      } else {
        const newId = 'soc-' + Date.now();
        targetItem = {
          id: newId,
          platform: data.platform || 'Facebook',
          url: data.url || 'https://facebook.com',
          handle: data.handle || '@wealthychurch',
          enabled: data.enabled !== undefined ? data.enabled : true,
          order: socialLinks.length + 1,
          locations: data.locations || ['footer'],
        };
        setSocialLinks((prev) => [...prev, targetItem]);
      }
      addToast('success', 'Social Link Saved', targetItem.platform);
    } catch (e: any) {
      addToast('error', 'Social Link Error', e.message);
    }
  };

  const deleteSocialLink = async (id: string) => {
    setSocialLinks((prev) => prev.filter((s) => s.id !== id));
    addToast('warning', 'Social Link Removed', id);
  };

  const toggleSocialLinkStatus = async (id: string) => {
    const target = socialLinks.find((s) => s.id === id);
    if (target) {
      await saveSocialLink({ id, enabled: !target.enabled });
    }
  };

  const reorderSocialLinks = async (links: SocialLink[]) => {
    const updated = links.map((l, idx) => ({ ...l, order: idx + 1 }));
    setSocialLinks(updated);
    addToast('info', 'Reordered', 'Social links order updated.');
  };

  const updateSocialLinksList = async (links: SocialLink[]) => {
    setSocialLinks(links);
    if (db && isRealFirebase) {
      await setDoc(doc(db, 'settings', 'socialLinks'), { links });
    }
    addToast('success', 'Social Links Updated', 'All social links saved.');
  };

  // 9. Website Settings
  const updateWebsiteSettings = async (data: Partial<WebsiteSettings>) => {
    try {
      const updated: WebsiteSettings = {
        ...settings,
        ...data,
        brandColors: {
          ...settings.brandColors,
          ...(data.brandColors || {}),
        },
        contactInfo: {
          ...settings.contactInfo,
          ...(data.contactInfo || {}),
        },
        seoDefaults: {
          ...settings.seoDefaults,
          ...(data.seoDefaults || {}),
        },
        updatedAt: new Date().toISOString(),
      };
      setSettings(updated);

      if (db && isRealFirebase) {
        await setDoc(doc(db, 'settings', 'global'), updated);
      }
      addToast('success', 'Website Settings Saved', 'Brand and contact details updated.');
    } catch (e: any) {
      addToast('error', 'Settings Error', e.message);
    }
  };

  // 10. Contact Messages
  const submitContactForm = async (form: Omit<ContactMessage, 'id' | 'status' | 'submittedAt'>) => {
    try {
      const newMsg: ContactMessage = {
        ...form,
        id: 'msg-' + Date.now(),
        status: 'unread',
        submittedAt: new Date().toISOString(),
      };
      setContactMessages((prev) => [newMsg, ...prev]);

      if (db && isRealFirebase) {
        await setDoc(doc(db, 'contact_messages', newMsg.id), newMsg);
      }
      addToast('success', 'Message Sent!', 'Thank you! Apostle Walter Epie\'s pastoral team will get back to you.');
    } catch (e: any) {
      addToast('error', 'Form Submission Error', e.message);
    }
  };

  const updateContactMessage = async (id: string, updates: Partial<ContactMessage>) => {
    setContactMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...updates } : m)));
    if (db && isRealFirebase) {
      await updateDoc(doc(db, 'contact_messages', id), updates as any);
    }
  };

  const updateContactMessageStatus = async (id: string, status: ContactMessage['status']) => {
    setContactMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
    addToast('info', 'Status Updated', `Message marked as ${status}`);
  };

  const updateContactMessageNotes = async (id: string, internalNotes: string) => {
    setContactMessages((prev) => prev.map((m) => (m.id === id ? { ...m, internalNotes } : m)));
    addToast('success', 'Note Saved', 'Internal note updated.');
  };

  const deleteContactMessage = async (id: string) => {
    setContactMessages((prev) => prev.filter((m) => m.id !== id));
    if (db && isRealFirebase) {
      await deleteDoc(doc(db, 'contact_messages', id));
    }
    addToast('warning', 'Message Deleted', 'Removed from contact inbox.');
  };

  // Global Search
  const searchContent = (query: string): SearchItem[] => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results: SearchItem[] = [];

    // Search Sermons
    sermons.forEach((s) => {
      if (
        s.title.toLowerCase().includes(q) ||
        s.speaker.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.scriptureReference.toLowerCase().includes(q)
      ) {
        results.push({
          id: s.id,
          type: 'sermon',
          title: s.title,
          subtitle: `Sermon by ${s.speaker} (${s.date})`,
          date: s.date,
          category: s.seriesName,
          url: '#sermons',
          snippet: s.description.slice(0, 120) + '...',
        });
      }
    });

    // Search Devotionals
    devotionals.forEach((d) => {
      if (
        d.title.toLowerCase().includes(q) ||
        d.scripturePassage.toLowerCase().includes(q) ||
        d.content.toLowerCase().includes(q) ||
        d.prayerPoint.toLowerCase().includes(q)
      ) {
        results.push({
          id: d.id,
          type: 'devotional',
          title: d.title,
          subtitle: `Daily Devotional — ${d.scripturePassage} (${d.date})`,
          date: d.date,
          url: '#devotional',
          snippet: d.content.slice(0, 120) + '...',
        });
      }
    });

    // Search Events
    events.forEach((e) => {
      if (
        e.title.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: e.id,
          type: 'event',
          title: e.title,
          subtitle: `Church Event at ${e.location} on ${e.date}`,
          date: e.date,
          category: e.category,
          url: '#events',
          snippet: e.description.slice(0, 120) + '...',
        });
      }
    });

    // Search Ministries
    ministries.forEach((m) => {
      if (
        m.name.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.leaderName.toLowerCase().includes(q)
      ) {
        results.push({
          id: m.id,
          type: 'ministry',
          title: m.name,
          subtitle: `Ministry led by ${m.leaderName}`,
          url: '#ministries',
          snippet: m.description.slice(0, 120) + '...',
        });
      }
    });

    return results;
  };

  const resetToDefaultSeedData = () => {
    setHomepage(INITIAL_HOMEPAGE_CONFIG);
    setDevotionals(INITIAL_DEVOTIONALS);
    setSermons(INITIAL_SERMONS);
    setEvents(INITIAL_EVENTS);
    setMinistries(INITIAL_MINISTRIES);
    setGallery(INITIAL_GALLERY);
    setLiveStream(INITIAL_LIVESTREAM_CONFIG);
    setSocialLinks(INITIAL_SOCIAL_LINKS);
    setSettings(INITIAL_WEBSITE_SETTINGS);
    setContactMessages(INITIAL_CONTACT_MESSAGES);
    addToast('info', 'Reset Complete', 'Restored to default seed data for Apostle Walter Epie & Bamenda Sanctuary.');
  };

  return (
    <CMSContext.Provider
      value={{
        homepage,
        devotionals,
        sermons,
        events,
        ministries,
        gallery,
        liveStream,
        socialLinks,
        settings,
        contactMessages,
        toasts,
        addToast,
        removeToast,
        updateHomepageSection,
        saveDevotional,
        addDevotional,
        updateDevotional,
        deleteDevotional,
        toggleDevotionalPublish,
        toggleDevotionalFeatured,
        saveSermon,
        addSermon,
        updateSermon,
        deleteSermon,
        toggleSermonPublish,
        toggleSermonFeatured,
        saveEvent,
        addEvent,
        updateEvent,
        deleteEvent,
        toggleEventPublish,
        toggleEventFeatured,
        saveMinistry,
        addMinistry,
        updateMinistry,
        deleteMinistry,
        toggleMinistryStatus,
        reorderMinistries,
        addGalleryItem,
        deleteGalleryItem,
        updateLiveStreamConfig,
        saveSocialLink,
        updateSocialLinksList,
        deleteSocialLink,
        toggleSocialLinkStatus,
        reorderSocialLinks,
        updateWebsiteSettings,
        submitContactForm,
        updateContactMessage,
        updateContactMessageStatus,
        updateContactMessageNotes,
        deleteContactMessage,
        searchContent,
        resetToDefaultSeedData,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  const context = useContext(CMSContext);
  if (!context) throw new Error('useCMS must be used within CMSProvider');
  return context;
};
