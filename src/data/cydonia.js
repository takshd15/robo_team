// "Meet Cydonia" on the front page: pick a subteam, see its part of the rover light up.
// `part` matches a group in the drawing (components/CydoniaDrawing/cydoniaDrawing.js).
// `team` is the subteam's slug in subteams.js, for the link to its page.
export const cydonia = {
  title: 'Meet Cydonia',
  linkLabel: 'Meet the team',
  parts: [
    {
      part: 'mech',
      name: 'Mechanical',
      team: 'mechanical',
      fact: 'Structure, suspension and moving assemblies. Every wheel on Cydonia has its own motor.',
    },
    {
      part: 'elec',
      name: 'Electrical',
      team: 'electrical',
      fact: 'Power distribution, wiring and the electrical architecture, from the battery to the antenna.',
    },
    {
      part: 'emb',
      name: 'Embedded',
      team: 'embedded',
      fact: 'Sensors, actuators and communications, tied together with reliable low-level code.',
    },
    {
      part: 'ctrl',
      name: 'Control',
      team: 'control',
      fact: 'Motion control for the rover and its robotic arm. The arm closes with four jaws.',
    },
    {
      part: 'soft',
      name: 'Software & AI',
      team: 'software-&-ai',
      fact: 'Navigation, autonomy and task execution, starting from what the mast cameras see.',
    },
    {
      part: 'sci',
      name: 'Science',
      team: 'science',
      fact: 'Plans and runs the science mission. A small container on the side holds soil samples.',
    },
  ],
}
