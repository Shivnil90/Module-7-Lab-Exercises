
import { createContext, useContext, useState } from 'react';

const MoodContext = createContext();

const moods = [
  { name: 'Happy', emoji: '😊' },
  { name: 'Cool', emoji: '😎' },
  { name: 'Love', emoji: '😍' },
  { name: 'Thinking', emoji: '🤔' },
  { name: 'Celebrating', emoji: '🥳' },
  { name: 'Sleepy', emoji: '😴' },
];

export function MoodProvider({ children }) {
  const [currentMoodIndex, setCurrentMoodIndex] = useState(0);

  const changeMood = () => {
    setCurrentMoodIndex((previousIndex) =>
      (previousIndex + 1) % moods.length
    );
  };

  const currentMood = moods[currentMoodIndex];

  return (
    <MoodContext.Provider value={{ currentMood, changeMood }}>
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  return useContext(MoodContext);
}
