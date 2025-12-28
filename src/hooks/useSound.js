import { Howl } from 'howler';
import { useCallback } from 'react';

// Placeholder sound files
const soundPaths = {
  drop: '/sounds/drop.mp3', // Assume these paths exist in public folder
  clear: '/sounds/clear.mp3',
  gameOver: '/sounds/gameOver.mp3',
  twistActivate: '/sounds/twistActivate.mp3',
};

const sounds = {};

// Initialize sounds only once
for (const key in soundPaths) {
  sounds[key] = new Howl({
    src: [soundPaths[key]],
    html5: true, // Use HTML5 Audio to avoid iOS bugs
  });
}

export const useSound = () => {
  const playSound = useCallback((type) => {
    if (sounds[type]) {
      sounds[type].play();
    }
  }, []);

  // You can extend this to include mute/unmute or volume controls
  // const mute = useCallback(() => Howler.mute(true), []);
  // const unmute = useCallback(() => Howler.mute(false), []);

  return { playSound };
};
