// The opening screen of the front page: the night scene with Cydonia driving.
// `{members}` in the intro is replaced by the "Team members" number from stats.js,
// so the two never disagree.
export const hero = {
  title: 'Build a Mars rover with us.',
  intro:
    'RoboTeam Twente is {members} students from the University of Twente and Saxion. We design, wire and code Cydonia, our first Mars rover, at the Future Factory in Enschede.',
  primary: { label: 'Join the crew', href: '/join' },
  secondary: { label: 'Meet Cydonia', href: '/#cydonia' },

  // Bottom of the screen: from Enschede to the Cydonia region on Mars.
  coordinates: '52.24° N 6.85° E → Cydonia 40.7° N 9.5° W',
  scrollHint: 'Scroll',

  // Facts that draw in one by one while scrolling, each with a line to its part of the rover.
  // `points` names a spot on the drawing (see CYDONIA_POINTS in components/CydoniaDrawing).
  callouts: [
    { part: 'Mobility', text: 'Every wheel has its own motor.', points: 'frontWheel' },
    { part: 'Control', text: 'The arm closes with four jaws.', points: 'gripper' },
    { part: 'Science', text: 'A small box holds soil samples.', points: 'sampleBox' },
  ],
}
