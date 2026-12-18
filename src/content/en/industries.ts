import type { Industry } from "../types";

export const industries: Industry[] = [
  {
    id: "airports",
    slug: "airports",
    name: "Airports and intermodal mobility",
    short:
      "Short-, mid- and long-stay car parks with pre-booking and guidance to the right zone for each passenger.",
    metaTitle: "Parking systems for airports",
    metaDescription:
      "Smart parking for airports: duration-based zones, pre-booking, number plate recognition and central monitoring across several car parks.",
    hero: {
      eyebrow: "Airports",
      title: "Parking as the first step of the journey",
      lead: "Passengers need to get from the access road to the terminal without hesitation. Duration-based zones, pre-booking and clear guidance make parking a predictable part of the trip.",
    },
    context: [
      "An airport usually runs several car parks with different roles: the drop-off zone in front of the terminal, short-stay parking for people meeting passengers, long-stay parking for travellers, and spaces set aside for staff, car hire companies and transport operators. Each has its own tariff, its own rules and its own rhythm.",
      "Peaks follow the flight schedule rather than conventional rush hours, and the holiday season changes occupancy completely. Passengers arrive in a hurry, often for the first time, with luggage and little time to spare. Any hold-up at an entry or exit quickly spreads to the access roads and the terminal forecourt.",
    ],
    challenges: [
      {
        title: "Zones with different durations",
        text: "Drop-off, short stay and long stay each need their own tariffs and time limits, applied consistently on a single platform.",
      },
      {
        title: "Flight-driven peaks",
        text: "Clustered arrivals and departures create waves of vehicles that are hard to absorb with lanes relying on tickets and payment at exit.",
      },
      {
        title: "Drivers unfamiliar with the site",
        text: "Many passengers use the car park rarely and need clear directions to the right zone and to available spaces.",
      },
      {
        title: "Users with different rights",
        text: "Staff, crews, car hire firms and transport operators need differentiated access that does not slow down the public lanes.",
      },
    ],
    approach: [
      {
        title: "Pre-booking",
        text: "Passengers can book a space before they travel and receive a digital credential, a QR code or their number plate, that is recognised at entry.",
      },
      {
        title: "Ticketless entry",
        text: "Number plate recognition can match the vehicle to its booking or season pass, so the barrier opens without a stop at the terminal.",
      },
      {
        title: "Guidance by zone and level",
        text: "Variable message signs and bay sensors show availability by zone and level, directing drivers before they reach the entry.",
      },
      {
        title: "Central monitoring",
        text: "The management software brings every car park into one interface: occupancy, transactions, equipment status and remote assistance over the intercom.",
      },
    ],
    solutions: ["digital", "anpr", "guidance", "parcs", "payments", "software"],
    highlights: [
      "Pre-booking",
      "Duration-based zones",
      "Level-by-level guidance",
      "Multi-car-park operation",
    ],
    cta: {
      title: "Plan airport parking by zone and flow",
      text: "Tell us how your car parks are organised and who uses them. We will come back with an architecture proposal suited to your traffic flows.",
    },
  },
  {
    id: "retail",
    slug: "shopping-centres",
    name: "Shopping centres",
    short:
      "Smooth access for visitors, merchant validations and guidance to free spaces on the busiest days.",
    metaTitle: "Parking systems for shopping centres",
    metaDescription:
      "Smart parking for shopping centres: ticketless entry, merchant validations, flexible payment options and guidance to available spaces.",
    hero: {
      eyebrow: "Shopping centres",
      title: "The visit starts and ends in the car park",
      lead: "The car park is the customer's first and last contact with the centre. Access without unnecessary stops and simple payment support the shopping experience instead of interrupting it.",
    },
    context: [
      "A shopping centre car park handles a large number of short visits every day, with high turnover of spaces. Alongside customers, the same infrastructure serves shop staff, suppliers, couriers and sometimes season pass holders from nearby offices or homes. Each group keeps different hours and holds different access rights.",
      "Congestion builds in the evenings, at weekends and during sales or holiday periods, when finding a space becomes the main source of frustration. Tariff policy is often tied to shopping behaviour: free periods, discounts conditional on a purchase, or rates that vary by zone and time of day.",
    ],
    challenges: [
      {
        title: "Queues at peak times",
        text: "Issuing tickets at entry and taking payment at exit slow the lanes down precisely when visitor flow is at its highest.",
      },
      {
        title: "Searching for a free space",
        text: "Without occupancy information, drivers circulate between levels, add to internal traffic and fill the car park unevenly.",
      },
      {
        title: "Purchase-linked discounts",
        text: "Free parking and discounts granted by shops are hard to manage with stamps or paper tickets, and hard to reconcile afterwards.",
      },
      {
        title: "Staff and customers together",
        text: "Shop staff can take the spaces closest to the entrances unless access is separated by zone or by time band.",
      },
    ],
    approach: [
      {
        title: "Ticketless entry and exit",
        text: "The number plate can act as the credential for the visit: the camera reads it at entry and payment is matched to the same plate before exit.",
      },
      {
        title: "Merchant validations",
        text: "Shops can grant discounts or free time through a web portal or validators, and the operator can see who issued each validation.",
      },
      {
        title: "Guidance to the bay",
        text: "Bay sensors and aisle-end signs show where spaces are free, including those reserved for families or for disabled drivers.",
      },
      {
        title: "Several ways to pay",
        text: "Automatic pay stations, card payment directly at exit, or payment by phone before returning to the car, depending on the chosen configuration.",
      },
    ],
    solutions: ["ticketless", "guidance", "digital", "payments", "anpr", "ev"],
    highlights: [
      "Merchant validations",
      "Guidance to the bay",
      "Ticketless entry",
      "Pay by phone",
    ],
    cta: {
      title: "Let's talk about your shopping centre car park",
      text: "Tell us how many entries, levels and user groups you have. We will show you how access, validations, payment and guidance can work together.",
    },
  },
  {
    id: "hotels",
    slug: "hotels",
    name: "Hotels",
    short:
      "Parking access tied to the length of stay and issued at reception, with guests, visitors and staff kept separate.",
    metaTitle: "Parking systems for hotels",
    metaDescription:
      "Smart parking for hotels: guest access valid for the length of the stay, repeated entries and exits, and separate zones for visitors and staff.",
    hero: {
      eyebrow: "Hotels",
      title: "Parking as part of the stay",
      lead: "Guests receive their access rights with the room, and those rights end at departure. Reception manages parking from the same interface, with no cards to collect and no manual calculations.",
    },
    context: [
      "A hotel car park is usually small and shared between staying guests, conference delegates, restaurant or spa customers and employees. Guests drive in and out several times a day, and their access rights need to begin at check-in and end at check-out, without anyone having to intervene.",
      "Arrivals cluster in the afternoon and departures in the morning, while events bring many non-resident visitors within a short window. In city hotels, spaces are frequently targeted by drivers with no connection to the property. Reception staff should not, in practice, end up working as car park operators.",
    ],
    challenges: [
      {
        title: "Access tied to the stay",
        text: "Parking rights must cover exactly the period of the booking, allow repeated entries and exits, and expire automatically at departure.",
      },
      {
        title: "Limited capacity",
        text: "With few spaces available, unauthorised vehicles directly affect guests who have reserved parking.",
      },
      {
        title: "Events and occasional visitors",
        text: "Conferences and receptions bring visitors for a few hours, under different access and tariff rules from staying guests.",
      },
      {
        title: "Extra work at reception",
        text: "Issuing cards by hand, validating tickets and resolving exceptions take up the front desk team's time.",
      },
    ],
    approach: [
      {
        title: "Guest access",
        text: "Reception can issue a digital credential, a QR code or a number plate, valid for the length of the stay and for multiple entries and exits.",
      },
      {
        title: "Number plate recognition",
        text: "Once the vehicle is registered, the camera reads its plate at every pass and the guest no longer needs a card or a ticket.",
      },
      {
        title: "Separate rules for events",
        text: "Event attendees can receive invitations with time-limited access, or validations that apply the rate agreed with the organiser.",
      },
      {
        title: "Integration with hotel systems",
        text: "Through an open API, the parking software can be connected to the property management system; specific integrations are confirmed per project.",
      },
    ],
    solutions: ["digital", "anpr", "ticketless", "parcs", "payments", "ev"],
    highlights: [
      "Access for the stay",
      "Multiple entries and exits",
      "Event invitations",
    ],
    cta: {
      title: "Link parking to the guest journey",
      text: "Tell us how your reception works and what kinds of visitors you receive. We will propose an operating model that fits the hotel's capacity.",
    },
  },
  {
    id: "offices",
    slug: "office-buildings",
    name: "Office buildings",
    short:
      "Spaces allocated by tenant, access for employees and expected visitors, and real data on how the car park is used.",
    metaTitle: "Parking systems for office buildings",
    metaDescription:
      "Smart parking for office buildings: tenant allocations, digital season passes, visitor access and occupancy data for the property manager.",
    hero: {
      eyebrow: "Office buildings",
      title: "Every space, used by whoever needs it",
      lead: "In an office building, parking is a contractual resource. Tenant allocations, access without stopping and occupancy data help the property manager run it with precision.",
    },
    context: [
      "In an office building, parking spaces are a contractual resource: each tenant has a quota, and the property manager has to honour it and be able to evidence it. Most users are regulars, employees with a season pass, joined by visitors, suppliers, couriers and maintenance crews.",
      "Traffic is strongly directional: entries concentrated in the morning, exits in the late afternoon. Hybrid working leaves many named spaces empty on certain days while other employees have nowhere to park. In mixed-use buildings, the same car park may also open to the public in the evenings and at weekends.",
    ],
    challenges: [
      {
        title: "Tenant quotas",
        text: "Each company's number of spaces has to be tracked and capped without the property manager counting vehicles by hand.",
      },
      {
        title: "Named spaces left empty",
        text: "Under hybrid working, spaces assigned to a single person stay unused on the days that person works from home.",
      },
      {
        title: "Visitors and suppliers",
        text: "Access for expected visitors often means phone calls to reception, paper lists and waiting at the barrier.",
      },
      {
        title: "The morning peak",
        text: "Entries are concentrated in a short window, and any slow identification step pushes the queue back onto the street.",
      },
    ],
    approach: [
      {
        title: "Season passes and groups",
        text: "The management software defines groups per tenant, with a maximum number of vehicles on site at once and rights by zone, day and time band.",
      },
      {
        title: "Identification without stopping",
        text: "Number plate recognition or proximity readers open the barrier for pass holders, with no ticket and no need to lower the window.",
      },
      {
        title: "Pre-registered visitors",
        text: "The host can send the visitor a digital invitation valid for a set period, and the access is logged against the inviting company.",
      },
      {
        title: "Reports for the manager",
        text: "Occupancy data by tenant and time band shows how spaces are actually used and supports decisions on reallocation or sharing.",
      },
    ],
    solutions: ["anpr", "digital", "software", "ticketless", "ev", "guidance"],
    highlights: [
      "Tenant quotas",
      "Pre-registered visitors",
      "Digital season passes",
      "Occupancy reports",
    ],
    cta: {
      title: "See how the building's car park is really used",
      text: "Tell us about your tenant mix and how spaces are allocated today. We will propose an access and reporting set-up for your building.",
    },
  },
  {
    id: "residential",
    slug: "residential-developments",
    name: "Residential developments",
    short:
      "Secure access for residents, guests announced in advance and private spaces protected from unauthorised vehicles.",
    metaTitle: "Parking systems for residential developments",
    metaDescription:
      "Smart parking for residential developments: access by number plate, temporary guest invitations, remote assistance and EV charging.",
    hero: {
      eyebrow: "Residential developments",
      title: "Easy access for residents, control for the manager",
      lead: "People who live in the development drive in without effort. Those without access rights stay outside the barrier. The manager grants and withdraws rights in software, not through remote controls.",
    },
    context: [
      "In a residential development, the car park runs around the clock, usually with no staff on site. Spaces are owned or rented by name, and users change rarely: residents, family members and tenants. They are joined by guests, couriers, service companies and, when needed, emergency vehicles.",
      "The main constraint is security: access has to be convenient for those who live there and closed to everyone else. Remote controls and cards get lost, copied or kept by former tenants. Where the development includes ground-floor retail, its customers need a separate zone with rules of its own.",
    ],
    challenges: [
      {
        title: "Credentials that are hard to control",
        text: "Remote controls and cards pass between people, and withdrawing access when a tenant changes depends on getting them physically returned.",
      },
      {
        title: "Guests and deliveries",
        text: "Without a simple procedure, residents go down to open the barrier or leave access open, which defeats the control altogether.",
      },
      {
        title: "Private spaces taken",
        text: "Vehicles that follow another car in, or stay beyond the permitted period, occupy spaces that belong to someone else.",
      },
      {
        title: "Unstaffed operation",
        text: "Faults and unexpected situations have to be resolved remotely, at any hour, with no operator present.",
      },
    ],
    approach: [
      {
        title: "The number plate as access key",
        text: "Residents' vehicles are registered in the system and recognised by the camera at entry and exit. A right withdrawn in the software stops being valid.",
      },
      {
        title: "Temporary access for guests",
        text: "Where the portal is available, residents can use a self-service account to create a time-limited invitation for guests or service companies.",
      },
      {
        title: "Remote assistance",
        text: "The lane intercom connects the driver to an operator or the manager, who can check the situation and open the barrier remotely.",
      },
      {
        title: "Charging for electric vehicles",
        text: "Charging points can be integrated into the same platform, so that access to them and their use can be tracked per resident.",
      },
    ],
    solutions: ["anpr", "digital", "parcs", "ev", "cloud"],
    highlights: [
      "Resident access",
      "Temporary invitations",
      "Unstaffed operation",
      "EV charging",
    ],
    cta: {
      title: "Prepare the development's car park for unstaffed operation",
      text: "Tell us how many entries and spaces the development has and how they are allocated. We will propose an access solution that suits residents and the manager.",
    },
  },
  {
    id: "hospitals",
    slug: "hospitals",
    name: "Hospitals",
    short:
      "Separate flows for patients, visitors and staff, with emergency vehicle access kept clear at all times.",
    metaTitle: "Parking systems for hospitals",
    metaDescription:
      "Smart parking for hospitals: separate zones for staff, patients and visitors, tariffs with exemptions and emergency routes kept clear.",
    hero: {
      eyebrow: "Hospitals",
      title: "Predictable parking where time matters",
      lead: "People arriving at a hospital are often under pressure. The parking system has to be easy to understand, keep flows apart and stay out of the way of emergencies.",
    },
    context: [
      "A hospital never closes, and its car park serves very different groups at the same time: clinical staff on shifts, patients with appointments, patients returning regularly for treatment, relatives, suppliers and technical services. Ambulances and emergency vehicles need routes that cannot be blocked under any circumstances.",
      "Shift changes and clinic hours create overlapping peaks. Many drivers are elderly, anxious or have reduced mobility, so interaction with the equipment has to be minimal and clear. Tariffs carry a social dimension: grace periods, exemptions and concessions for certain categories of patient.",
    ],
    challenges: [
      {
        title: "Unobstructed emergency access",
        text: "The queue at the public entry must not reach the ambulance route, and barriers cannot delay an emergency vehicle.",
      },
      {
        title: "Spaces for staff",
        text: "Doctors and nurses arriving for a shift need to find a space, however busy the visitor area happens to be.",
      },
      {
        title: "Tariffs with exceptions",
        text: "Long-term patients, disabled people and relatives may hold special entitlements that are hard to apply correctly through manual procedures.",
      },
      {
        title: "Vulnerable users",
        text: "Complicated equipment, lost tickets and a single place to pay add stress to a visit that is already difficult.",
      },
    ],
    approach: [
      {
        title: "Separate zones and lanes",
        text: "Staff, the public and emergency vehicles can have distinct entries and zones, each with its own rules, so that the flows do not cross.",
      },
      {
        title: "Priority for emergency vehicles",
        text: "Registered emergency vehicles can be recognised by their number plate, and the barrier on the dedicated lane opens with no action from the driver.",
      },
      {
        title: "Validations and exemptions",
        text: "Wards or front desks can apply discounts or free parking through a validation portal, while tariffs and grace periods remain configurable by the operator.",
      },
      {
        title: "Assistance at every point",
        text: "The intercom at terminals and pay stations connects the user to an operator who can help remotely, including by correcting a misread plate.",
      },
    ],
    solutions: ["parcs", "anpr", "digital", "payments", "guidance", "software"],
    highlights: [
      "Clear emergency routes",
      "Staff zones",
      "Patient validations",
      "Remote assistance",
    ],
    cta: {
      title: "Separate the flows in your hospital car park",
      text: "Tell us about your entries, user groups and current tariff rules. We will propose a layout that keeps emergency routes clear.",
    },
  },
  {
    id: "municipalities",
    slug: "municipalities",
    name: "Municipalities",
    short:
      "Public car parks, park and ride and resident zones managed as one, with occupancy information available in real time.",
    metaTitle: "Parking systems for municipalities",
    metaDescription:
      "Smart parking for cities: public car parks and park and ride managed centrally, real-time occupancy data and integration with urban mobility.",
    hero: {
      eyebrow: "Municipalities",
      title: "A parking policy that can be measured",
      lead: "Parking is an instrument of urban mobility. A shared platform for public car parks gives the authority data, control over tariffs and useful information for drivers.",
    },
    context: [
      "A local authority manages a mixed portfolio: multi-storey and underground car parks, barrier-controlled surface sites, park and ride facilities on the edge of town and zones with resident permits. Users are just as varied, from residents and commuters to tourists and traders, and their expectations often conflict.",
      "Traffic generated by the search for a space loads the centre at peak hours and on event days. Tariffs are set by public decision and must be applied transparently. Equipment installed in phases, from different suppliers, makes an overall view difficult, and public procurement calls for open, documented solutions.",
    ],
    challenges: [
      {
        title: "Car parks managed in isolation",
        text: "Each site has its own system and its own reports, so the authority has no single view of occupancy and revenue.",
      },
      {
        title: "Search traffic",
        text: "Drivers who do not know where spaces are free circulate through the centre and add to the congestion car parks are meant to relieve.",
      },
      {
        title: "Multiple user groups",
        text: "Residents, commuters and occasional visitors need different tariffs and rights, applied correctly and easy to explain publicly.",
      },
      {
        title: "Transparency and audit",
        text: "Parking revenue is public money, so every transaction and every exception has to be traceable and justifiable.",
      },
    ],
    approach: [
      {
        title: "One platform for every site",
        text: "A single management software brings the city's car parks together, with data kept separate per site and access rights set for each operator.",
      },
      {
        title: "Information before arrival",
        text: "Variable message signs on the approach roads display available spaces and direct drivers towards car parks with spare capacity.",
      },
      {
        title: "Data available through an API",
        text: "Occupancy data can be made available to mobility apps, the city's portal or the traffic management centre.",
      },
      {
        title: "Digital permits and payments",
        text: "Residents and commuters can manage their permits online, while visitors can pay at automatic pay stations, by card or by phone.",
      },
    ],
    solutions: ["smart-city", "guidance", "software", "parcs", "payments", "digital"],
    highlights: [
      "Park and ride",
      "Multi-site platform",
      "Real-time occupancy",
      "Data through an API",
    ],
    cta: {
      title: "Bring the city's car parks into a single view",
      text: "Tell us which car parks you manage and which systems are already in place. We will look together at how they can be integrated and what data can be published.",
    },
  },
  {
    id: "universities",
    slug: "universities",
    name: "Universities",
    short:
      "Access by user group for students, academic staff and visitors, on campuses with several car parks and variable timetables.",
    metaTitle: "Parking systems for universities",
    metaDescription:
      "Smart parking for campuses: digital permits per academic year, zones for staff and students, visitor access and unified management.",
    hero: {
      eyebrow: "Universities",
      title: "One campus, several car parks, the same rules",
      lead: "Digital permits, zone-based rights and guidance between car parks help a university share a limited number of spaces among groups with very different timetables.",
    },
    context: [
      "A university campus resembles a small town: several car parks spread between faculties, halls of residence, laboratories and sports facilities, each with a different public. Academic and administrative staff park daily, students according to their timetable, while visitors, suppliers and conference delegates come occasionally.",
      "Demand follows the academic calendar: busy at the start of term and during exams, close to empty in the holidays. During the day, occupancy shifts with the lecture timetable. Admissions, graduation ceremonies and sports fixtures bring large numbers of people onto campus who do not know the site.",
    ],
    challenges: [
      {
        title: "Permits by category",
        text: "Staff, students, hall residents and external collaborators hold different rights, which are renewed every term or academic year.",
      },
      {
        title: "Scattered car parks",
        text: "Sites are physically separate and often equipped differently, which makes it hard to apply the same rules across the campus.",
      },
      {
        title: "Uneven occupancy",
        text: "Some car parks are full first thing in the morning, while others a short distance away stay partly empty.",
      },
      {
        title: "Events on campus",
        text: "Open days, conferences and entrance exams call for temporary access for many visitors without blocking regular users.",
      },
    ],
    approach: [
      {
        title: "Digital permits",
        text: "Students and employees can apply for and renew their permit from a self-service account, with validity following the academic calendar set by the university.",
      },
      {
        title: "Rights by zone",
        text: "Each group gets access only to its allocated car parks, by day and time band, based on the number plate or a proximity card.",
      },
      {
        title: "Guidance between car parks",
        text: "Signs at the campus entrances show availability in each car park, so drivers can head straight for a site with free spaces.",
      },
      {
        title: "Access for events",
        text: "Organisers can send out QR code invitations valid on the day of the event, while other visitors pay at automatic pay stations or by phone.",
      },
    ],
    solutions: ["digital", "anpr", "guidance", "software", "parcs", "payments"],
    highlights: [
      "Academic-year permits",
      "Rights by zone",
      "Guidance between car parks",
      "Event access",
    ],
    cta: {
      title: "Organise campus parking by group and zone",
      text: "Tell us about your car parks, user groups and current allocation rules. We will propose a structure of permits and rights that is easy to administer.",
    },
  },
  {
    id: "stations",
    slug: "rail-and-bus-stations",
    name: "Rail and bus stations",
    short:
      "Commuter car parks, short-stop zones and park and ride linked to rail and road passenger transport.",
    metaTitle: "Parking systems for rail and bus stations",
    metaDescription:
      "Smart parking for rail and bus stations: commuter season passes, short-stop zones, park and ride and real-time occupancy information.",
    hero: {
      eyebrow: "Rail and bus stations",
      title: "The link between the car and public transport",
      lead: "Travellers have a fixed departure time. The station car park has to offer a dependable space and access without delay, for the daily commute and for a brief stop alike.",
    },
    context: [
      "A rail or bus station car park serves two kinds of user with opposite needs. Commuters leave the car in the morning and collect it in the evening, every day, usually on a season pass. People dropping off passengers, taxis and ride-hailing services stop only briefly, as close to the station entrance as possible.",
      "Peaks are short and predictable, tied to train or coach arrivals and departures. A traveller who cannot find a space risks missing the connection, so certainty of a space matters more than price. A central location also attracts drivers with no link to public transport, who take spaces intended for travellers.",
    ],
    challenges: [
      {
        title: "Long stay and short stop",
        text: "All-day commuter parking and the quick drop-off zone need different rules and tariffs on the same constrained site.",
      },
      {
        title: "Spaces taken by other drivers",
        text: "With no link to actual public transport use, park and ride ends up being used as ordinary parking for the city centre.",
      },
      {
        title: "Limited time before departure",
        text: "Travellers cannot afford to hunt for a space or wait at the barrier when the train leaves at a fixed time.",
      },
      {
        title: "Extended operating hours",
        text: "The first and last services run outside normal working hours, when there are no staff in the car park.",
      },
    ],
    approach: [
      {
        title: "Season passes for commuters",
        text: "Digital season passes linked to the number plate allow ticketless entry and exit and can be renewed online, with no trip to a counter.",
      },
      {
        title: "Time-limited stopping zone",
        text: "Cameras record entry and exit times for the drop-off zone, and the configured tariff discourages staying beyond the permitted period.",
      },
      {
        title: "A space booked before setting off",
        text: "The booking platform lets travellers secure a space for a given day and drive straight to the indicated car park.",
      },
      {
        title: "Tariffs linked to travel",
        text: "Where the transport operator allows it, the travel ticket or pass can be used as a validation for a park and ride rate.",
      },
    ],
    solutions: ["anpr", "digital", "smart-city", "ticketless", "payments", "guidance"],
    highlights: [
      "Park and ride",
      "Commuter season passes",
      "Short-stop zone",
      "Pre-booking",
    ],
    cta: {
      title: "Connect parking to the passenger flow",
      text: "Tell us how the station car park is used today and who operates it. We will propose a set-up for commuters, short stops and park and ride.",
    },
  },
  {
    id: "logistics",
    slug: "logistics-centres",
    name: "Logistics centres",
    short:
      "Access control for trucks, scheduled slots and a record of time spent in the yard, from gate to loading bay.",
    metaTitle: "Access control for logistics centres",
    metaDescription:
      "Solutions for logistics centres: truck identification at the gate, scheduled slots, yard management and records of dwell times.",
    hero: {
      eyebrow: "Logistics centres",
      title: "From gate to loading bay, every movement recorded",
      lead: "In a warehouse, vehicle access is part of the operational chain. Automatic identification at the gate and scheduled slots give the dispatch team a clear picture of the yard.",
    },
    context: [
      "At a logistics centre, vehicles do not come to park but to load or unload. The gate receives articulated lorries, vans and courier vehicles, driven by employees of different hauliers who are often unfamiliar with the site. Separately, staff and visitors need a car park for passenger cars that does not cross heavy traffic.",
      "The schedule is dictated by delivery windows and loading bay availability, not by drivers' preferences. Trucks that arrive too early wait in the yard or on the public road. Long vehicles need wide lanes, generous turning radii and equipment that can be reached from the cab. Manual logging at the gate slows the whole flow.",
    ],
    challenges: [
      {
        title: "Manual registration at the gate",
        text: "Document checks and plate numbers noted by the security guard create truck queues and leave incomplete records.",
      },
      {
        title: "Arrivals outside the slot",
        text: "Vehicles arriving before or after their scheduled window crowd the yard and unbalance activity at the loading bays.",
      },
      {
        title: "No visibility of the yard",
        text: "Without an up-to-date record, dispatch does not know how many trucks are on site, since when and in which area.",
      },
      {
        title: "Heavy traffic and passenger cars",
        text: "Mixing trucks, staff and visitors on the same entries raises safety risks and slows both flows down.",
      },
    ],
    approach: [
      {
        title: "Automatic identification at the gate",
        text: "Cameras read the vehicle's number plate and check it against the list of expected transports, and the barrier opens only for those authorised.",
      },
      {
        title: "Scheduled slots",
        text: "The haulier receives access for a specific time window; arrivals outside it can be flagged and directed to the waiting area.",
      },
      {
        title: "Record of time on site",
        text: "Every entry and exit is logged with time and vehicle, giving dispatch the current state of the yard and a history of dwell times.",
      },
      {
        title: "Separate flows",
        text: "Heavy vehicle lanes and the staff car park have distinct entries, equipment and rules, all managed from the same software platform.",
      },
    ],
    solutions: ["logistics", "anpr", "software", "digital", "parcs"],
    highlights: [
      "Scheduled slots",
      "Identification at the gate",
      "Yard records",
      "Separate flows",
    ],
    cta: {
      title: "Bring order to access at the gate",
      text: "Tell us about your vehicle types, number of gates and how deliveries are scheduled. We will propose an access flow adapted to the site.",
    },
  },
  {
    id: "venues",
    slug: "stadiums-and-exhibition-centres",
    name: "Stadiums and exhibition centres",
    short:
      "Parking sold in advance, steady entry before the event and orderly departure afterwards, by zone and access category.",
    metaTitle: "Parking systems for stadiums and exhibitions",
    metaDescription:
      "Smart parking for stadiums and exhibition centres: spaces sold in advance, access by zone, dynamic guidance and tariffs configured per event.",
    hero: {
      eyebrow: "Stadiums and exhibition centres",
      title: "Ready for the days when everyone arrives at once",
      lead: "On event day, the car park works at full capacity within a very short window. Advance sales, zone-based access and dynamic guidance spread the flow before queues form.",
    },
    context: [
      "The car park of a stadium or exhibition centre stands almost empty on most days and runs at full capacity within a short window. Spectators arrive gradually before the event and leave almost simultaneously at the end. Alongside the public, access has to be provided for officials, media, sponsors, teams, exhibitors and suppliers.",
      "Every event has a different profile: a match, a concert and a trade fair differ in duration, audience and tariff. At exhibitions, build-up and breakdown periods bring goods vehicles with time-limited access. Coordination with traffic police, public transport and neighbouring car parks is essential.",
    ],
    challenges: [
      {
        title: "A concentrated entry peak",
        text: "Taking payment and issuing a ticket at entry for every vehicle cannot keep pace with the flow in the hours before the event.",
      },
      {
        title: "Simultaneous departure",
        text: "At the end, every vehicle wants to leave at the same time, and payment at exit turns the lanes into the bottleneck.",
      },
      {
        title: "Different access categories",
        text: "VIP areas, media, staff and exhibitors need separate car parks and credentials that cannot easily be passed on.",
      },
      {
        title: "Event-specific tariffs",
        text: "Prices, open zones and rules change from one event to the next and have to be configured in advance by the operator.",
      },
    ],
    approach: [
      {
        title: "Parking sold in advance",
        text: "A space can be booked and paid for before the event, with the QR code or number plate serving as the credential at entry.",
      },
      {
        title: "No payment in the exit lane",
        text: "When parking is paid in advance or before returning to the car, the driver has no payment left to make at the exit terminal.",
      },
      {
        title: "Dynamic guidance by zone",
        text: "Variable message signs direct vehicles to zones that still have space and can be updated as the car parks fill up.",
      },
      {
        title: "Event profiles",
        text: "The operator can prepare tariffs and access rights for each type of event ahead of time and apply them on the set date.",
      },
    ],
    solutions: ["digital", "ticketless", "guidance", "payments", "anpr", "software"],
    highlights: [
      "Parking sold in advance",
      "Access by zone",
      "Event-specific tariffs",
      "Dynamic guidance",
    ],
    cta: {
      title: "Get the car park ready for the next event",
      text: "Tell us what kinds of events you host and how your parking zones are divided. We will propose an operating model for peak days.",
    },
  },
  {
    id: "tourism",
    slug: "tourist-destinations-and-marinas",
    name: "Tourist destinations and marinas",
    short:
      "Seasonal car parks for resorts, visitor attractions and marinas, with booking and remote operation.",
    metaTitle: "Parking systems for tourist destinations",
    metaDescription:
      "Smart parking for resorts, visitor attractions and marinas: seasonal tariffs, bookings, long-stay access and remote operation.",
    hero: {
      eyebrow: "Tourist destinations and marinas",
      title: "Parking designed for high season and low season",
      lead: "Demand changes radically from one month to the next. Configurable tariffs, bookings and remote operation let the same car park work efficiently in both situations.",
    },
    context: [
      "Resorts, visitor attractions and marinas share strongly seasonal demand: short periods of heavy use followed by long stretches of low activity. Visitors come once, from other regions or from abroad, and expect clear instructions in their own language and the option to pay by card.",
      "In a marina, boat owners leave their car for days or weeks while they are out on the water, and access to the pontoons has to be reserved for them and their crews. At visitor attractions, coaches, motorhomes and cars share limited space, often in protected areas where the car park cannot be extended.",
    ],
    challenges: [
      {
        title: "Pronounced seasonality",
        text: "The infrastructure has to cope with the seasonal peak and remain operable with limited resources in the months with few visitors.",
      },
      {
        title: "Occasional visitors",
        text: "Drivers do not know the site, the rules or the language, so any unclear step at entry or payment causes delays.",
      },
      {
        title: "Long-stay parking",
        text: "Boat owners need secure parking for long periods, kept separate from the fast-turnover spaces used by visitors.",
      },
      {
        title: "Remote sites",
        text: "Many tourist car parks are far from an operational base, and a permanent staff presence cannot be justified.",
      },
    ],
    approach: [
      {
        title: "Seasonal tariffs",
        text: "The operator configures different tariffs for high season, low season, weekends or events without changing the installed equipment.",
      },
      {
        title: "Booking for peak days",
        text: "Visitors can secure a space before they set off, and the destination can limit access to the car park's actual capacity.",
      },
      {
        title: "Season passes for the marina",
        text: "Berth holders can be given access rights for the season or for the term of their contract, with temporary invitations for crew and guests.",
      },
      {
        title: "Remote operation",
        text: "Equipment status, occupancy and intercom calls can be monitored from a control centre located in another town.",
      },
    ],
    solutions: ["digital", "payments", "cloud", "anpr", "guidance", "parcs"],
    highlights: [
      "Seasonal tariffs",
      "Pre-booking",
      "Marina season passes",
      "Remote operation",
    ],
    cta: {
      title: "Match parking to the rhythm of the season",
      text: "Tell us about the destination, its peak periods and its visitor groups. We will propose a solution that works in season and out of season.",
    },
  },
];
