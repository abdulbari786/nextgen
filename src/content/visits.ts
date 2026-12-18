/**
 * Workshops NextGen runs on other colleges' campuses. One entry per visit,
 * newest first. Saad, 2026-12-19: Mumtaz is the only visit so far and more
 * are being planned, so the section reads as a record that will grow.
 *
 * Mumtaz: @abdulsacademy reel of 27 Nov 2026
 * (https://www.instagram.com/abdulsacademy/reel/DgQH-r3T5ZW/). Photographs are
 * the institute's own source stills for that reel, re-encoded at 1440px.
 */

export type VisitPhoto = { src: string; alt: string };

export type CollegeVisit = {
  college: string;
  dates: string;
  workshop: string;
  project: string;
  tool: string;
  summary: string;
  source: string;
  photos: readonly VisitPhoto[];
};

export const collegeVisits: readonly CollegeVisit[] = [
  {
    college: "Mumtaz Degree & P.G. College",
    dates: "25 and 26 November 2026",
    workshop: "Build your first AI model",
    project: "Palm gesture recognition",
    tool: "Google Teachable Machine",
    summary:
      "In the college's own lab, students captured examples, trained a palm gesture recognition model and tried it live.",
    source: "https://www.instagram.com/abdulsacademy/reel/DgQH-r3T5ZW/",
    photos: [
      { src: "/photos/visits/mumtaz-session.webp", alt: "A NextGen trainer presenting to students in the Mumtaz college lab" },
      { src: "/photos/visits/mumtaz-demo.webp", alt: "Students gathered around the demo table during the workshop" },
      { src: "/photos/visits/mumtaz-live-test.webp", alt: "The trainer demonstrating the gesture model with a phone in front of the class" },
      { src: "/photos/visits/mumtaz-palm-model.webp", alt: "The palm gesture model projected on screen while students watch" },
    ],
  },
];

export const visitsCopy = {
  eyebrow: "College visits",
  heading: "We bring AI into your college lab.",
  lede: "Hands-on workshops where students build and test a working AI model on their own campus.",
  workshopLabel: "Workshop",
  projectLabel: "Project",
  toolLabel: "Tool",
  watch: "Watch the workshop reel",
  more: "More college visits are being planned.",
  invite: "Invite NextGen to your college",
  inviteMessage:
    "Hello, I'd like to invite NextGen AI Training Institute to run an AI workshop at our college. Please share the details.",
} as const;
