import { useContext, useEffect, useState } from "react";

import { MotionPaused } from "../../../app/layout/MotionPreference";

const motionQuery = "(prefers-reduced-motion: reduce)";
const readingInterval = 2300;

export default function useTypingCycle(lengths: readonly number[], typingInterval = 28) {
  const paused = useContext(MotionPaused);
  const [frame, setFrame] = useState(() => ({
    index: 0,
    visible: lengths[0],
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
      visible = lengths[0];
      setFrame({ index, visible });
      if (!motion.matches && !paused) {
        timeout = window.setTimeout(nextCharacter, readingInterval);
      }
    }

    restart();
    motion.addEventListener("change", restart);

    return () => {
      window.clearTimeout(timeout);
      motion.removeEventListener("change", restart);
    };
  }, [lengths, paused, typingInterval]);

  return frame;
}
