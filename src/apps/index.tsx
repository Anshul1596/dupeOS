import React from 'react';
import Clock from './Clock';
import Notes from './Notes';
import Reminders from './Reminders';
import Weather from './Weather';
import Settings from './Settings';
import Camera from './Camera';
import Photos from './Photos';
import Messages from './Messages';
import Music from './Music';
import Maps from './Maps';
import Phone from './Phone';
import Mail from './Mail';
import Safari from './Safari';
import AppStore from './AppStore';
import Calendar from './Calendar';
import Health from './Health';

// Maps an app id (from src/data/apps.ts) to the screen it opens.
// Any app id not listed here just won't open (AppScreen renders an empty body).
export const appScreens: Record<string, React.ComponentType> = {
  clock: Clock,
  notes: Notes,
  reminders: Reminders,
  weather: Weather,
  settings: Settings,
  camera: Camera,
  photos: Photos,
  messages: Messages,
  music: Music,
  maps: Maps,
  phone: Phone,
  mail: Mail,
  safari: Safari,
  'app-store': AppStore,
  calendar: Calendar,
  health: Health,
};
