// "Join the waiting list" near the bottom of the front page.
// The form opens the visitor's mail app with a message to the contact address
// (contact.js), ready to send. `{email}` is replaced by that address.
export const waitingList = {
  title: 'Join the waiting list',
  lead: 'Applications are closed right now. Leave your email and we write to you when the next intake opens.',
  fieldLabel: 'Your email',
  placeholder: 'you@student.utwente.nl',
  button: 'Add me',
  note: 'Or write to {email}',
  invalid: 'That email address looks incomplete. Check it and try again.',
  sent: 'Your mail app opens with the message ready. Send it to {email} to be added.',
  mailSubject: 'Waiting list RoboTeam Twente',
  mailBody: "Please add me to the waiting list for the next intake.\n\nEmail: {visitor}\nStudy:\nSubteam I'm interested in:",

  // The moving picture on the left of the panel.
  video: {
    src: '/media/curiosity-wheels.webm',
    poster: '/media/curiosity-wheels-poster.jpg',
    label: "Timelapse of NASA Curiosity's wheels rolling over Martian ground",
    credit: '“Six Years of Curiosity’s Wheels on the Move (PIA26721)” by NASA/JPL-Caltech, public domain',
  },
}
