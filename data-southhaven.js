/* =========================================================
   SOUTH HAVEN CAMPUS KIOSK DATA
   The South Haven kiosk is the same kiosk with ?campus=southhaven
   at the end of its address. It reads data.js first (the program
   finder, directory fixes, video and other shared settings), then
   this file, which replaces the Todd Center details below.

   Tips:
   - Each entry sits between { and }, followed by a comma.
   - Lines starting with // are notes and are ignored.
   - Keep the quotation marks around every value.
   ========================================================= */

const SITE = {
  key: "southhaven",                       // the building key used by the maps (maps/buildings.json)
  name: "South Haven Campus",              // header and "Welcome to the ..." on the start screen
  shortName: "South Haven",                // the "South Haven / All of LMC" switch
  campus: "South Haven Campus",            // campus name as the directory writes it
  inHome: "at the South Haven Campus",     // "No events are scheduled at the South Haven Campus today."
  subtitle: "Lake Michigan College, 125 Veterans Blvd., South Haven, MI 49090",
  startText: "Touch here to search people, places or academic programs",

  /* Look of this kiosk: "lmc" for the LMC brand look (red, navy, Open Sans, LMC logo),
     or "" for the original look. The Todd Center kiosk uses THEME in data.js. */
  THEME: "lmc",

  /* Events come from the LMC calendar automatically (South Haven rooms, written LMCSH-SH...). */
  eventsFile: "events-southhaven.json",
  upcomingFile: "upcoming-southhaven.json",
  roomPrefix: "SH-",
  roomPattern: /\b(?:SH[-\s]?)?([12]\d{2})\b/i,

  /* Where people go for help. HELP_DESK is a room number on the map ("" = none). */
  HELP_DESK: "",
  helpPhrase: "the South Haven Campus office at (269) 637-7500",
  /* The \u codes keep phone numbers and hours from splitting across lines:
     \u2011 is a hyphen, \u00a0 a space, \u2013 a dash (\u2060 on each side keeps it attached). */
  FOOTER_HELP: "For help, call or text (269) 637\u20117500 or toll\u2011free 1\u2011800\u2011252\u20111562. Mon\u2013Thu\u00a08\u00a0a.m.\u2060\u2013\u20605\u00a0p.m., Fri\u00a08\u00a0a.m.\u2060\u2013\u20604\u00a0p.m.",

  /* The partner box (Berrien Talent) is not shown at South Haven. */
  PARTNER: null,

  /* ---------- Building map ----------
     Positions are percentages of the South Haven emergency plan page (the same
     measure as maps/buildings.json). YOU_ARE_HERE marks the kiosk, just inside Entrance 1. */
  YOU_ARE_HERE: {floor:1, x:40.8, y:61.3, label:"You are here"},
  FLOOR_NAME: {1:"First floor", 2:"Second floor"},
  floorChange: "Take the elevator or the stairs in the lobby.",

  ROOMS: {
    "123":{floor:1,x:13.89,y:34.16,area:"West end of the first-floor hallway. From the lobby, walk north to the main hallway and turn left."},
    "124":{floor:1,x:20.07,y:34.16,area:"West end of the first-floor hallway. From the lobby, walk north to the main hallway and turn left."},
    "125":{floor:1,x:25.41,y:34.16,area:"West end of the first-floor hallway. From the lobby, walk north to the main hallway and turn left."},
    "140":{floor:1,x:47.82,y:34.16,area:"East side of the first-floor hallway. From the lobby, walk north to the main hallway and turn right."},
    "141":{floor:1,x:54.61,y:34.16,area:"East side of the first-floor hallway. From the lobby, walk north to the main hallway and turn right."},
    "142":{floor:1,x:60.95,y:34.14,area:"East side of the first-floor hallway. From the lobby, walk north to the main hallway and turn right."},
    "143":{floor:1,x:67.57,y:34.14,area:"East side of the first-floor hallway. From the lobby, walk north to the main hallway and turn right."},
    "144":{floor:1,x:73.28,y:34.14,area:"East end of the first-floor hallway, past room 143."},
    "145":{floor:1,x:79.26,y:34.14,area:"East end of the first-floor hallway, past room 143."},
    "146":{floor:1,x:85.82,y:34.21,area:"East end of the first-floor hallway, past room 143."},
    "203":{floor:2,x:14.9,y:34.16,area:"West end of the second-floor hallway."},
    "204":{floor:2,x:21.07,y:34.16,area:"West end of the second-floor hallway."},
    "205":{floor:2,x:26.57,y:34.16,area:"West end of the second-floor hallway."},
    "209":{floor:2,x:35.47,y:34.16,area:"West of the stairs on the second-floor hallway."},
    "215":{floor:2,x:48.82,y:34.16,area:"East of the stairs on the second-floor hallway."},
    "216":{floor:2,x:55.62,y:34.16,area:"East of the stairs on the second-floor hallway."},
    "217":{floor:2,x:61.95,y:34.14,area:"East of the stairs on the second-floor hallway."},
    "219":{floor:2,x:68.57,y:34.14,area:"East end of the second-floor hallway."},
    "220":{floor:2,x:74.29,y:34.14,area:"East end of the second-floor hallway."},
    "221":{floor:2,x:80.26,y:34.14,area:"East end of the second-floor hallway."},
    "222":{floor:2,x:86.47,y:34.21,area:"East end of the second-floor hallway."},
    "KIDZONE":{floor:1,x:26.9,y:80.8,area:"South wing, at the far end past the lobby."},
    "REST1":{floor:1,x:42.8,y:38.9,area:"North of the lobby, off the main hallway."},
    "REST2":{floor:2,x:43.5,y:38.3,area:"Off the second-floor hallway, above the first-floor restrooms."},
    "ELEV1":{floor:1,x:42.6,y:50.0,area:"In the lobby, beside the stairs."},
    "ELEV2":{floor:2,x:43.8,y:49.7,area:"At the top of the lobby stairs."}
  },

  PLACES: [
    {id:"restrooms", name:"Restrooms", title:"On the first and second floors, off the main hallway.", room:"", loc:"REST1", multi:"REST", show:"Restrooms", keywords:"restroom bathroom washroom toilet mens womens"},
    {id:"elevator", name:"Elevator", title:"Serves the first and second floors.", room:"", loc:"ELEV1", multi:"ELEV", show:"Elevator", keywords:"elevator lift accessible"},
    {name:"KidZone", title:"South wing", room:"", loc:"KIDZONE", show:"KidZone", keywords:"kidzone kid zone children child care"},
    ...["123","124","125","140","141","142","143","144","145","146","203","204","205","209","215","216","217","219","220","221","222"]
      .map(r => ({name:"Room "+r, title:"Classroom", room:"SH-"+r, keywords:"classroom class room"}))
  ],

  /* The map page's notes for this building and for the Benton Harbor campus map. */
  MAP_INFO: {
    southhaven: `<div class="dir">Room numbers starting with 1 are on the first floor. Room numbers starting with 2 are on the second floor. Take the elevator or the stairs in the lobby between floors.</div></div>
      <div class="info"><h2>What's where</h2><ul>
        <li><b>First floor:</b> classrooms 123 to 125 (west) and 140 to 146 (east), KidZone in the south wing</li>
        <li><b>Second floor:</b> classrooms 203 to 209 (west) and 215 to 222 (east)</li>
        <li><b>Restrooms:</b> off the main hallway on both floors, north of the lobby</li></ul></div>`,
    campus: `<div class="dir">The Benton Harbor campus is at 2755 E Napier Ave., about 25 miles south of South Haven.</div></div>
      <div class="info"><h2>Buildings</h2><ul><li><b>Todd Center:</b> south end of campus</li><li><b>Hanson Technology Center:</b> just north of the Todd Center</li><li><b>Main Building:</b> north, on the pond</li><li><b>Mendel Center:</b> northeast, past Parking Lot 2</li><li><b>Beckwith Hall:</b> west, across Parking Lot 1</li><li><b>Welch Center:</b> far north, by Parking Lot 5</li></ul></div>`
  },

  /* ---------- Directions to other buildings, from South Haven ----------
     text:  how to get there from here
     phone: a link that opens directions on a phone, shown as a QR code */
  BUILDING_DIRECTIONS: {
    todd: {
      text: "The Todd Center is on the Benton Harbor campus, 2755 E Napier Ave., about 25 miles south of South Haven. Scan the code for driving directions.",
      phone: "https://www.google.com/maps/dir/?api=1&destination=Todd+Center%2C+Lake+Michigan+College%2C+Benton+Harbor%2C+MI"
    },
    main: {
      text: "The Main Building is on the Benton Harbor campus, 2755 E Napier Ave., about 25 miles south of South Haven. Scan the code for driving directions.",
      phone: "https://www.google.com/maps/dir/?api=1&destination=Lake+Michigan+College%2C+2755+E+Napier+Ave%2C+Benton+Harbor%2C+MI+49022"
    },
    hanson: {
      text: "The Hanson Technology Center is on the Benton Harbor campus, 2755 E Napier Ave., about 25 miles south of South Haven. Scan the code for driving directions.",
      phone: "https://www.google.com/maps/dir/?api=1&destination=Hanson+Technology+Center%2C+Lake+Michigan+College%2C+Benton+Harbor%2C+MI"
    },
    mendel: {
      text: "The Mendel Center is on the Benton Harbor campus, 2755 E Napier Ave., about 25 miles south of South Haven. Scan the code for driving directions.",
      phone: "https://www.google.com/maps/dir/?api=1&destination=Mendel+Center%2C+Lake+Michigan+College%2C+Benton+Harbor%2C+MI"
    },
    beckwith: {
      text: "Beckwith Hall, the student residence, is on the Benton Harbor campus, 2755 E Napier Ave., about 25 miles south of South Haven. Scan the code for driving directions.",
      phone: "https://www.google.com/maps/dir/?api=1&destination=Beckwith+Hall%2C+Lake+Michigan+College%2C+Benton+Harbor%2C+MI"
    },
    welch: {
      text: "The Welch Center for Wine & Viticulture is at 2774 E Empire Ave. in Benton Harbor, beside the Benton Harbor campus. Scan the code for driving directions.",
      phone: "https://www.google.com/maps/dir/?api=1&destination=Lake+Michigan+College+Welch+Center+for+Wine+%26+Viticulture%2C+2774+E+Empire+Ave%2C+Benton+Harbor%2C+MI+49022"
    },
    niles: {
      text: "The Bertrand Innovation Center (the Niles campus) is at 1905 Foundation Dr. in Niles, off US-31 in the Bertrand Crossing Industrial Park. Scan the code for driving directions.",
      phone: "https://www.google.com/maps/dir/?api=1&destination=Lake+Michigan+College+Bertrand+Innovation+Center%2C+1905+Foundation+Dr%2C+Niles%2C+MI+49120"
    },
    allegan: {
      text: "The Allegan Tech Center is at 2891 116th Ave. in Allegan, where Lake Michigan College offers classes and training. Scan the code for driving directions.",
      phone: "https://www.google.com/maps/dir/?api=1&destination=Allegan+Tech+Center%2C+2891+116th+Ave%2C+Allegan%2C+MI+49010"
    }
  }
};
