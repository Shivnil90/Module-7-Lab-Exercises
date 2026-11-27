
import { createContext, useContext, useState } from 'react';

const MoodContext = createContext();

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
      const currentIndex = moods.findIndex(
        (mood) => mood.name === previousMood.name
      );

      const nextIndex = (currentIndex + 1) % moods.length;

      return moods[nextIndex];
    });
  };

  return (
    <MoodContext.Provider value={{ currentMood, changeMood }}>
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  return useContext(MoodContext);
}
