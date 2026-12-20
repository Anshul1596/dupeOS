import React, { createContext, useContext, useState, useCallback } from 'react';

export type ToggleKey = 'wifi' | 'bluetooth' | 'airplane' | 'dnd' | 'flashlight';

export type NotificationItem = {
  id: string;
  appId: string;
  appName: string;
  icon: string;
  colors: [string, string];
  title: string;
  body: string;
  time: string;
};

export type Photo = { id: string; colors: [string, string]; time: string };
export type NoteItem = { id: string; text: string; time: string };
export type ReminderItem = { id: string; text: string; done: boolean };

type PhoneContextType = {
  toggles: Record<ToggleKey, boolean>;
  toggle: (key: ToggleKey) => void;
  brightness: number;
  setBrightness: (v: number) => void;
  volume: number;
  setVolume: (v: number) => void;

  notifications: NotificationItem[];
  addNotification: (n: Omit<NotificationItem, 'id' | 'time'>) => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;

  photos: Photo[];
  takePhoto: () => void;

  notes: NoteItem[];
  addNote: (text: string) => void;
  deleteNote: (id: string) => void;

  reminders: ReminderItem[];
  addReminder: (text: string) => void;
  toggleReminder: (id: string) => void;
  deleteReminder: (id: string) => void;

  steps: number;
  addSteps: (n: number) => void;

  appearance: 'auto' | 'light' | 'dark';
  setAppearance: (v: 'auto' | 'light' | 'dark') => void;

  favouritePhotos: string[];
  toggleFavouritePhoto: (id: string) => void;
  favouriteSong: boolean;
  toggleFavouriteSong: () => void;

  weatherTemp: number;
  refreshWeather: () => void;
};

const PhoneContext = createContext<PhoneContextType | null>(null);

let idCounter = 0;
const nextId = () => `id-${Date.now()}-${idCounter++}`;

const timeNow = () => {
  const d = new Date();
  const hh = d.getHours() % 12 || 12;
  const mm = d.getMinutes().toString().padStart(2, '0');
  return `${hh}:${mm}`;
};

export function PhoneProvider({ children }: { children: React.ReactNode }) {
  const [toggles, setToggles] = useState<Record<ToggleKey, boolean>>({
    wifi: true,
    bluetooth: false,
    airplane: false,
    dnd: false,
    flashlight: false,
  });
  const [brightness, setBrightness] = useState(0.7);
  const [volume, setVolume] = useState(0.5);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: nextId(),
      appId: 'messages',
      appName: 'Messages',
      icon: 'chatbubble',
      colors: ['#34D399', '#059669'],
      title: 'Aisha',
      body: 'Hey, are we still on for tomorrow?',
      time: '9:41 AM',
    },
    {
      id: nextId(),
      appId: 'reminders',
      appName: 'Reminders',
      icon: 'checkbox',
      colors: ['#60A5FA', '#1D4ED8'],
      title: 'Reminder',
      body: 'Finish the shader experiment',
      time: '8:15 AM',
    },
  ]);

  const addNotification = useCallback((n: Omit<NotificationItem, 'id' | 'time'>) => {
    setNotifications((prev) => [{ ...n, id: nextId(), time: timeNow() }, ...prev]);
  }, []);
  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);
  const clearNotifications = useCallback(() => setNotifications([]), []);

  const toggle = useCallback((key: ToggleKey) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const [photos, setPhotos] = useState<Photo[]>([
    { id: nextId(), colors: ['#F472B6', '#DB2777'], time: 'Yesterday' },
    { id: nextId(), colors: ['#60A5FA', '#2563EB'], time: 'Yesterday' },
  ]);
  const takePhoto = useCallback(() => {
    const palette: [string, string][] = [
      ['#FBBF24', '#D97706'],
      ['#34D399', '#059669'],
      ['#A78BFA', '#7C3AED'],
      ['#F87171', '#B91C1C'],
    ];
    const colors = palette[Math.floor(Math.random() * palette.length)];
    setPhotos((prev) => [{ id: nextId(), colors, time: 'Just now' }, ...prev]);
    addNotification({
      appId: 'camera',
      appName: 'Camera',
      icon: 'camera',
      colors: ['#6B7280', '#374151'],
      title: 'Photo Saved',
      body: 'A new photo was added to your library',
    });
  }, [addNotification]);

  const [notes, setNotes] = useState<NoteItem[]>([
    { id: nextId(), text: 'Optimize bundle: lazy-load the 3D component', time: 'Today' },
  ]);
  const addNote = useCallback((text: string) => {
    if (!text.trim()) return;
    setNotes((prev) => [{ id: nextId(), text, time: 'Just now' }, ...prev]);
  }, []);
  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const [reminders, setReminders] = useState<ReminderItem[]>([
    { id: nextId(), text: 'Finish the shader experiment', done: false },
    { id: nextId(), text: 'Wire up the regex visualizer', done: false },
  ]);
  const addReminder = useCallback((text: string) => {
    if (!text.trim()) return;
    setReminders((prev) => [...prev, { id: nextId(), text, done: false }]);
  }, []);
  const toggleReminder = useCallback((id: string) => {
    setReminders((prev) => prev.map((r) => (r.id === id ? { ...r, done: !r.done } : r)));
  }, []);
  const deleteReminder = useCallback((id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const [appearance, setAppearance] = useState<'auto' | 'light' | 'dark'>('dark');

  const [favouritePhotos, setFavouritePhotos] = useState<string[]>([]);
  const toggleFavouritePhoto = useCallback((id: string) => {
    setFavouritePhotos((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const [favouriteSong, setFavouriteSong] = useState(false);
  const toggleFavouriteSong = useCallback(() => setFavouriteSong((v) => !v), []);

  const [steps, setSteps] = useState(2481);
  const addSteps = useCallback((n: number) => setSteps((prev) => prev + n), []);

  const [weatherTemp, setWeatherTemp] = useState(72);
  const refreshWeather = useCallback(() => {
    setWeatherTemp(Math.round(55 + Math.random() * 35));
  }, []);

  return (
    <PhoneContext.Provider
      value={{
        toggles,
        toggle,
        brightness,
        setBrightness,
        volume,
        setVolume,
        notifications,
        addNotification,
        dismissNotification,
        clearNotifications,
        photos,
        takePhoto,
        notes,
        addNote,
        deleteNote,
        reminders,
        addReminder,
        toggleReminder,
        deleteReminder,
        steps,
        addSteps,
        appearance,
        setAppearance,
        favouritePhotos,
        toggleFavouritePhoto,
        favouriteSong,
        toggleFavouriteSong,
        weatherTemp,
        refreshWeather,
      }}
    >
      {children}
    </PhoneContext.Provider>
  );
}

export function usePhone() {
  const ctx = useContext(PhoneContext);
  if (!ctx) throw new Error('usePhone must be used within PhoneProvider');
  return ctx;
}