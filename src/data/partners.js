// The partners on the front page ("Our partners"), in this order.
//
// `size: 'Main'` shows a partner in the big top row (the two universities).
// A cell shows the logo when there is one and the name when there isn't, and is
// a link to the partner when `url` is set. Logos and websites came from the
// team's design draft (roboteam-ten.vercel.app); new logos are uploaded in the admin.
export const partnersIntro = {
  title: 'Our partners',
  lead: 'Cydonia is built with their help. Support comes as components, manufacturing access, expertise, software, facilities, training and funding. Want to join them? Write to {email}.',
}

const logo = (file) => `/images/partners/${file}`

export const partners = [
  { id: 'university-of-twente', name: 'University of Twente', size: 'Main', logo: logo('university-of-twente.png'), url: 'https://www.utwente.nl/en/' },
  { id: 'saxion', name: 'Saxion University of Applied Sciences', size: 'Main', logo: logo('saxion-university-of-applied-sciences.jpg'), url: 'https://www.saxion.nl/' },
  { id: 'rs-group', name: 'RS', logo: logo('rs.svg'), url: 'https://nl.rs-online.com/web/' },
  { id: 'xsens', name: 'Xsens', logo: logo('xsens.png'), url: 'https://www.xsens.com/' },
  { id: 'etc', name: 'ETC', logo: logo('etc.png'), url: 'https://werkenbijetc.nl/' },
  { id: 'vdl-etg-almelo', name: 'VDL ETG Almelo', logo: logo('vdl-etg-almelo.svg'), url: 'https://www.vdlgroep.com/nl' },
  { id: 'benchmark', name: 'Benchmark', logo: logo('benchmark.png'), url: 'https://www.bench.com/almelo-the-netherlands' },
  { id: 'eurocircuits', name: 'Eurocircuits', logo: logo('eurocircuits.png'), url: 'https://www.eurocircuits.com/' },
  { id: 'demcon', name: 'Demcon', logo: logo('demcon.png'), url: 'https://demcon.com/nl' },
  { id: 'ansys', name: 'Ansys', logo: logo('ansys.png'), url: 'https://ansys.synopsys.com/' },
  { id: 'infinite-simulation-systems', name: 'Infinite Simulation Systems', logo: logo('ansys-infinite-simulation-systems-b-v.png'), url: 'https://www.infinite.nl/en/' },
  { id: 'stmicroelectronics', name: 'STMicroelectronics', logo: logo('stmicroelectronics.png'), url: 'https://www.st.com/content/st_com/en.html' },
  { id: 'wurth-elektronik', name: 'Würth Elektronik', logo: logo('wurth-elektronik.svg'), url: 'https://www.we-online.com/en/' },
  { id: 'jbc-soldering', name: 'JBC Soldering', logo: logo('jbc-soldering.png'), url: 'https://www.jbctools.com/' },
  { id: 'loctite', name: 'Loctite', logo: logo('loctite.png'), url: 'https://www.loctiteproducts.com/' },
  { id: 'bossard', name: 'Bossard', logo: logo('bossard.jpg'), url: 'https://www.bossard.com/global-en/' },
  { id: 'rosenxt', name: 'Rosenxt', logo: logo('rosenxt.png'), url: 'https://www.rosen-nxt.com/en' },
  { id: 'liefveld-coffee', name: 'Liefveld Coffee', logo: logo('liefveld-coffee.png'), url: 'https://liefveldcoffee.nl/' },
  { id: 'polymaker', name: 'Polymaker', logo: logo('polymaker.png'), url: 'https://polymaker.com/' },
]
