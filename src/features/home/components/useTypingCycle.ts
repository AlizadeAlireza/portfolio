import { useEffect, useState } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
const readingInterval = 2300;

export default function useTypingCycle(lengths: readonly number[], typingInterval = 28) {
  const [frame, setFrame] = useState(() => ({
    index: 0,
    visible: window.matchMedia(motionQuery).matches ? lengths[0] : 0,
  }));

  useEffect(() => {
    const motion = window.matchMedia(motionQuery);
    let timeout: number;
    let index = 0;
    let visible = 0;

    function nextCharacter() {
      if (visible === lengths[index]) {
        index = (index + 1) % lengths.length;
        visible = 0;
      } else {
        visible += 1;
      }
      setFrame({ index, visible });
      timeout = window.setTimeout(
        nextCharacter,
        visible === lengths[index] ? readingInterval : typingInterval,
      );
    }

    function restart() {
      window.clearTimeout(timeout);
      index = 0;
      visible = motion.matches ? lengths[0] : 0;
      setFrame({ index, visible });
      if (!motion.matches) {
        timeout = window.setTimeout(nextCharacter, typingInterval);
      }
    }

    restart();
    motion.addEventListener("change", restart);

    return () => {
      window.clearTimeout(timeout);
      motion.removeEventListener("change", restart);
    };
  }, [lengths, typingInterval]);

  return frame;
}
