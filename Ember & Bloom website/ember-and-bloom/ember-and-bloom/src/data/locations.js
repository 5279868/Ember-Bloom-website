// hours: [open, close] in 24h decimals, Portland time.
export const locations = [
  {
    id: 'pearl', name: 'Pearl District', tag: 'Flagship & Roastery', address: '1028 NW Glisan St',
    street: 'NW Glisan St', cross: 'NW 11th Ave',
    hoursText: ['Mon-Fri 6:30am-6pm', 'Sat-Sun 7am-5pm'], weekday: [6.5, 18], weekend: [7, 17],
    note: 'Roastery tours Saturdays at 10am',
  },
  {
    id: 'division', name: 'Division Street', address: '3847 SE Division St',
    street: 'SE Division St', cross: 'SE 38th Ave',
    hoursText: ['Mon-Fri 7am-5pm', 'Sat-Sun 7:30am-4pm'], weekday: [7, 17], weekend: [7.5, 16],
  },
  {
    id: 'alberta', name: 'Alberta Arts', address: '2215 NE Alberta St',
    street: 'NE Alberta St', cross: 'NE 22nd Ave',
    hoursText: ['Mon-Fri 7am-4pm', 'Sat-Sun 8am-3pm'], weekday: [7, 16], weekend: [8, 15],
  },
  {
    id: 'sellwood', name: 'Sellwood', address: '7614 SE 13th Ave',
    street: 'SE 13th Ave', vertical: true,
    hoursText: ['Mon-Fri 7am-3pm', 'Sat-Sun 8am-2pm'], weekday: [7, 15], weekend: [8, 14],
  },
]

export const directionsUrl = (l) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${l.address}, Portland, OR`)}`
