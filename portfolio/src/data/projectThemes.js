export const PROJECT_THEMES = [
  {
    name: 'indigo',
    washDark: 'rgba(83, 74, 183, 0.28)',
    washLight: 'rgba(83, 74, 183, 0.14)',
    wash: 'rgba(83, 74, 183, 0.22)',
    dot: '#7c74d6',
  },
  {
    name: 'emerald',
    washDark: 'rgba(29, 158, 117, 0.26)',
    washLight: 'rgba(29, 158, 117, 0.13)',
    wash: 'rgba(29, 158, 117, 0.20)',
    dot: '#2bbd8e',
  },
  {
    name: 'terracotta',
    washDark: 'rgba(216, 90, 48, 0.26)',
    washLight: 'rgba(216, 90, 48, 0.13)',
    wash: 'rgba(216, 90, 48, 0.20)',
    dot: '#e4744e',
  },
  {
    name: 'stone',
    washDark: 'rgba(136, 135, 128, 0.26)',
    washLight: 'rgba(136, 135, 128, 0.14)',
    wash: 'rgba(136, 135, 128, 0.20)',
    dot: '#a8a69e',
  },
];

export const CATEGORY_LABELS = {
  fullstack: 'Systems',
  agents: 'AI Agents',
  research: 'Research',
};

export function getProjectTheme(index) {
  return PROJECT_THEMES[index % PROJECT_THEMES.length];
}
