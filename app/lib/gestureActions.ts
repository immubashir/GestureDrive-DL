export type GestureType = "like" | "dislike" | "palm" | "fist" | "none";
export type ModeType = "music" | "call";

export const gestureActions: Record<
  ModeType,
  Record<GestureType, string>
> = {
  music: {
    like: "Volume Up",
    dislike: "Volume Down",
    fist: "Play / Pause",
    palm: "Next Track",
    none: "No Action",
  },

  call: {
    like: "Answer",
    dislike: "Decline",
    fist: "Mute",
    palm: "Hold",
    none: "No Action",
  },
};
