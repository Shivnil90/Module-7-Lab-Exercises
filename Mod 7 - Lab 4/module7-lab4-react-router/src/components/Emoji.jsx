
import { useMood } from '../context/MoodContext';

function Emoji() {
  const { currentMood, changeMood } = useMood();

  return (
    <div className="emoji-container">
      <h2>Current Mood</h2>

      <div className="emoji-display">
        <span>{currentMood.emoji}</span>
        <h3>{currentMood.name}</h3>
      </div>

      <button onClick={changeMood}>
        Change Mood
      </button>
    </div>
  );
}

export default Emoji;
