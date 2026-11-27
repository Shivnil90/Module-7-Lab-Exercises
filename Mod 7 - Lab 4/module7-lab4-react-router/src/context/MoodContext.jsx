
import { createContext, useContext, useState } from 'react';

const MoodContext = createContext(null);

const moods = [
  { emoji: '😊', name: 'Happy' },
  { emoji: '😎', name: 'Cool' },
  { emoji: '😍', name: 'Love' },
  { emoji: '🤔', name: 'Thinking' },
  { emoji: '🥳', name: 'Celebrating' },
  { emoji: '😴', name: 'Sleepy' }
];

export function MoodProvider({ children }) {
  const [currentMood, setCurrentMood] = useState(moods[0]);

  const changeMood = () => {
    setCurrentMood((previousMood) => {
      const index = moods.findIndex(
        (mood) => mood.name === previousMood.name
      );

      return moods[(index + 1) % moods.length];
    });
  };

  return (
    <MoodContext.Provider value={{ currentMood, changeMood }}>
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  const context = useContext(MoodContext);

  if (!context) {
    throw new Error('useMood must be used inside MoodProvider');
  }

  return context;
}
