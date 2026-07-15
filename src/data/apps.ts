export type AppItem = {
  id: string;
  name: string;
  icon: keyof typeof import('@expo/vector-icons/Ionicons').default.glyphMap;
  colors: [string, string];
};

export const apps: AppItem[] = [
  { id: 'messages', name: 'Messages', icon: 'chatbubble-ellipses', colors: ['#34D399', '#059669'] },
  { id: 'photos', name: 'Photos', icon: 'images', colors: ['#F472B6', '#DB2777'] },
  { id: 'camera', name: 'Camera', icon: 'camera', colors: ['#6B7280', '#374151'] },
  { id: 'weather', name: 'Weather', icon: 'partly-sunny', colors: ['#60A5FA', '#2563EB'] },
  { id: 'notes', name: 'Notes', icon: 'reader', colors: ['#FBBF24', '#D97706'] },
  { id: 'settings', name: 'Settings', icon: 'settings', colors: ['#9CA3AF', '#4B5563'] },
  { id: 'music', name: 'Music', icon: 'musical-notes', colors: ['#F87171', '#B91C1C'] },
  { id: 'maps', name: 'Maps', icon: 'map', colors: ['#4ADE80', '#15803D'] },
  { id: 'calendar', name: 'Calendar', icon: 'calendar', colors: ['#F87171', '#DC2626'] },
  { id: 'clock', name: 'Clock', icon: 'time', colors: ['#1F2937', '#111827'] },
  { id: 'reminders', name: 'Reminders', icon: 'list-circle', colors: ['#60A5FA', '#1D4ED8'] },
  { id: 'health', name: 'Health', icon: 'pulse', colors: ['#FB7185', '#E11D48'] },
];

export const dockApps: AppItem[] = [
  { id: 'phone', name: 'Phone', icon: 'call', colors: ['#4ADE80', '#16A34A'] },
  { id: 'safari', name: 'Safari', icon: 'compass', colors: ['#60A5FA', '#2563EB'] },
  { id: 'mail', name: 'Mail', icon: 'mail', colors: ['#60A5FA', '#1D4ED8'] },
  { id: 'app-store', name: 'App Store', icon: 'apps', colors: ['#38BDF8', '#0284C7'] },
];
