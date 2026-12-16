import React from "react";
import { Composition } from "remotion";
import { Short01Autocomplete, SHORT01_DURATION_FRAMES, SHORT01_FPS, SHORT01_HEIGHT, SHORT01_WIDTH } from "./shorts/01-autocomplete/Short01Autocomplete";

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
    </>
  );
};
