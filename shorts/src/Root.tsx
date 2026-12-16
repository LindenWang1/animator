import React from "react";
import { Composition } from "remotion";
import { Short01Autocomplete, SHORT01_DURATION_FRAMES, SHORT01_FPS, SHORT01_HEIGHT, SHORT01_WIDTH } from "./shorts/01-autocomplete/Short01Autocomplete";
import { Short02ReflectionWave, SHORT02_DURATION_FRAMES, SHORT02_FPS, SHORT02_HEIGHT, SHORT02_WIDTH } from "./shorts/02-reflection-wave/Short02ReflectionWave";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Short01Autocomplete"
        component={Short01Autocomplete}
        durationInFrames={SHORT01_DURATION_FRAMES}
        fps={SHORT01_FPS}
        width={SHORT01_WIDTH}
        height={SHORT01_HEIGHT}
        defaultProps={{}}
      />
      <Composition
        id="Short02ReflectionWave"
        component={Short02ReflectionWave}
        durationInFrames={SHORT02_DURATION_FRAMES}
        fps={SHORT02_FPS}
        width={SHORT02_WIDTH}
        height={SHORT02_HEIGHT}
        defaultProps={{}}
      />
    </>
  );
};
