/**
 * GIA's own events, in the order and wording GIA uses everywhere. Every page
 * takes the names from here. All other events are collaborations, or GIA plays
 * a supporting role.
 */
export const flagship = {
  holi: "Holi",
  independenceDay: "Independence Day",
  ganpati: "Ganpati Utsav and Shobha Yatra",
  garba: "Garba and Dandiya Night",
} as const;

export const flagshipNames = Object.values(flagship);

/** For use in a sentence. */
export const flagshipSentence = `${flagshipNames.slice(0, -1).join(", ")}, and ${flagshipNames.at(-1)}`;
