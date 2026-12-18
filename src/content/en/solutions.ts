import type { Solution } from "../types";

const equipmentNote =
  "The actual equipment configuration and the compatibility between components are confirmed for each project, following a site assessment.";

export const solutions: Solution[] = [
  {
    id: "parcs",
    slug: "parking-access-revenue-control-parcs",
    name: "Parking Access & Revenue Control (PARCS)",
    short:
      "An integrated system for access control and revenue control: lane equipment, pay stations and management software.",
    metaTitle: "PARCS: Parking Access and Revenue Control Systems",
    metaDescription:
      "Integrated PARCS: entry and exit stations, barriers, pay stations, readers, LPR cameras and management software for car parks.",
    hero: {
      eyebrow: "PARCS",
      title: "Access and revenue in one system",
      lead: "Lane equipment, pay stations and management software work from the same data, from the moment a vehicle arrives to the revenue report.",
    },
    overview: [
      "A PARCS (Parking Access and Revenue Control System) brings access control and revenue control together in a single architecture. Entry and exit stations, barriers, pay stations, readers and licence plate recognition cameras are coordinated by management software that records every transit and every transaction.",
      "The same system can run under several operating models: ticket-based, ticketless, licence-plate based or, where local legislation allows, barrier-free. The model is chosen according to the type of car park, the user profile and the tariff policy, and a single lane can accept more than one type of credential.",
      "For the operator, the result is a single view of the car park: who came in, how long they stayed, what they paid and what condition the equipment is in. The system can be deployed in the cloud or on local infrastructure; the model is established per project, along with the integrations required.",
    ],
    flow: {
      title: "How a transit works",
      steps: [
        {
          title: "Arrival at entry",
          text: "The vehicle reaches the entry lane and the station identifies the driver by ticket, card, QR code or licence plate.",
          icon: "car",
        },
        {
          title: "Barrier opens",
          text: "The system checks access rights, records the entry time and raises the barrier.",
          icon: "barrier",
        },
        {
          title: "Payment",
          text: "Before leaving, the driver pays at a pay station, at the exit or through a digital channel, depending on the configuration.",
          icon: "card",
        },
        {
          title: "Exit",
          text: "The exit station confirms the payment or the access right and clears the lane.",
          icon: "check",
        },
        {
          title: "Data recorded",
          text: "The transit and the transaction reach the management software, where they are available for monitoring and reporting.",
          icon: "server",
        },
      ],
    },
    features: [
      {
        title: "Coordinated lane equipment",
        text: "Entry and exit stations, barriers and readers communicate with the central software, so every lane applies the same rules.",
      },
      {
        title: "Several credential types",
        text: "The same lane can handle tickets, cards, QR codes and licence plates, depending on the chosen configuration.",
      },
      {
        title: "Configurable tariffs",
        text: "The operator defines tariffs by time band, zone or user category and can update them from the software.",
      },
      {
        title: "Season tickets and access rights",
        text: "Season ticket holders, staff and visitors receive different access rights, all managed centrally.",
      },
      {
        title: "Remote assistance",
        text: "The lane intercom connects the driver to an operator, who can see the situation and step in without going to the lane.",
      },
      {
        title: "Reports and data export",
        text: "Transactions, occupancy and equipment status can be followed on dashboards and exported for analysis.",
      },
    ],
    benefits: [
      {
        title: "One record of revenue",
        text: "Every transaction is tied to a transit, which makes reconciliation simpler and easier to verify.",
      },
      {
        title: "Fewer interventions at the lane",
        text: "Everyday situations can be resolved remotely from the control room, without sending staff out.",
      },
      {
        title: "Operational flexibility",
        text: "The operating model can change over time, from tickets to ticketless access, depending on the equipment installed.",
      },
      {
        title: "Real-time visibility",
        text: "The operator follows occupancy, transits and equipment status in a single interface.",
      },
    ],
    equipment: [
      "entry-terminal",
      "exit-terminal",
      "barrier",
      "pay-station",
      "anpr-camera",
      "reader",
      "intercom",
      "signage",
    ],
    equipmentNote,
    industries: ["airports", "retail", "hospitals", "offices", "hotels", "municipalities"],
    related: ["ticketless", "payments", "software"],
    cta: {
      title: "Talk through your car park configuration",
      text: "Tell us how many lanes you have, who your users are and how you charge. We will come back with a proposed architecture and next steps.",
    },
  },
  {
    id: "free-flow",
    slug: "free-flow-parking",
    name: "Free Flow Parking",
    short:
      "Barrier-free access: vehicles are identified by licence plate and payment is made afterwards or automatically.",
    metaTitle: "Free Flow Parking: Barrier-Free Access",
    metaDescription:
      "Barrier-free parking with vehicles identified by licence plate and payment made afterwards or automatically, where local legislation allows.",
    hero: {
      eyebrow: "Free Flow",
      title: "In and out without stopping",
      lead: "Vehicles are identified by licence plate at entry and exit. Payment takes place after the stay or automatically, with no barriers and no ticket.",
    },
    overview: [
      "A free flow car park has no barriers. Licence plate recognition cameras identify each vehicle at entry and at exit, and the system calculates the length of stay from the two reads. The driver does not stop in the lane and does not take a ticket.",
      "Payment is made after the stay, at a pay station or online, or automatically for users who have an account with a payment method attached. Sessions that remain unpaid are handled through a payment follow-up process defined by the operator in line with the applicable legislation.",
      "Barrier-free operation with follow-up of non-payment is possible only where local legislation allows it. For that reason, every project starts with a review of the legal framework, the signage required and the way vehicle data is processed, before any equipment is chosen.",
    ],
    flow: {
      title: "A vehicle's journey",
      steps: [
        {
          title: "Entry without stopping",
          text: "The camera reads the licence plate at entry and the system opens a parking session.",
          icon: "camera",
        },
        {
          title: "Parking",
          text: "The vehicle parks freely. Signage in the car park tells the driver about tariffs and how to pay.",
          icon: "car",
        },
        {
          title: "Exit without stopping",
          text: "On departure, the second read closes the session and the system calculates the duration and the charge.",
          icon: "camera",
        },
        {
          title: "Payment afterwards or automatic",
          text: "The driver pays online or at a pay station, or is charged automatically if they have a registered account.",
          icon: "phone",
        },
        {
          title: "Unpaid sessions followed up",
          text: "Unpaid sessions are flagged to the operator and handled under the agreed procedure, where legislation allows.",
          icon: "server",
        },
      ],
    },
    features: [
      {
        title: "Identification by plate",
        text: "The licence plate becomes the access credential; no tickets, cards or other physical media are needed.",
      },
      {
        title: "Sessions calculated automatically",
        text: "The length of stay is derived by matching the entry read with the exit read.",
      },
      {
        title: "Several payment channels",
        text: "Payment can be made at a pay station, online or automatically, depending on the project configuration.",
      },
      {
        title: "Access lists",
        text: "Season ticket holders, service vehicles and other categories can be recognised and handled under their own rules.",
      },
      {
        title: "Read verification",
        text: "Uncertain reads can be reviewed and corrected by an operator in the management software.",
      },
      {
        title: "Signage for drivers",
        text: "Signs at the entrance and inside the car park set out the rules, tariffs and ways to pay.",
      },
    ],
    benefits: [
      {
        title: "Free-moving traffic at access points",
        text: "With no barriers, vehicles do not stop in the lane, which limits queues at entry and exit.",
      },
      {
        title: "Less equipment in the lane",
        text: "No barriers and no tickets means fewer mechanical components to maintain and no paper consumables.",
      },
      {
        title: "A simple journey for the driver",
        text: "The driver enters, parks and leaves; payment is handled separately, through the channel they prefer.",
      },
      {
        title: "Data on every session",
        text: "The operator has a record of entries, exits and payments that supports analysis and planning.",
      },
    ],
    equipment: ["anpr-camera", "pay-station", "signage"],
    equipmentNote,
    industries: ["retail", "airports", "venues", "municipalities", "tourism"],
    related: ["anpr", "payments", "digital"],
    cta: {
      title: "Find out whether free flow suits your site",
      text: "We review the site, the traffic flows and the applicable legal framework with you, then propose the operating model that fits.",
    },
  },
  {
    id: "anpr",
    slug: "anpr-lpr-plate-recognition",
    name: "ANPR/LPR Plate Recognition",
    short:
      "Cameras read the licence plate and the system uses it for access, payment and the record of transits.",
    metaTitle: "ANPR/LPR Licence Plate Recognition for Parking",
    metaDescription:
      "Automatic licence plate recognition for car parks: access, payment and transit records, with reads the operator can verify.",
    hero: {
      eyebrow: "ANPR / LPR",
      title: "The licence plate becomes the credential",
      lead: "Lane cameras read the plate and the system links the number to the vehicle's entry, payment and exit.",
    },
    overview: [
      "Automatic number plate recognition (ANPR, also known as LPR) turns the image of a plate into text that the parking system can use. The camera captures the vehicle in the lane, the software extracts the number, and the number is linked to an event: an entry, an exit, a payment or an access-right check.",
      "The plate can be the main credential, as in ticketless or barrier-free car parks, or an additional control element linked to a ticket or a season ticket. The read is stored with the transit, and the rules for retaining images and plate numbers are set by the operator in line with data protection legislation.",
      "Read quality depends on camera positioning, lighting, lane geometry and the condition of the plates. These conditions are examined for each lane during the site assessment, and for uncertain reads the management software lets the operator check the image and correct the number.",
    ],
    flow: {
      title: "From image to decision",
      steps: [
        {
          title: "Vehicle detected",
          text: "The vehicle enters the reading zone of the camera installed in the lane.",
          icon: "car",
        },
        {
          title: "Image captured",
          text: "The camera captures an image of the licence plate as the vehicle passes.",
          icon: "camera",
        },
        {
          title: "Plate read",
          text: "The software extracts the characters and sends the number to the management system.",
          icon: "server",
        },
        {
          title: "Rules checked",
          text: "The number is compared with the season tickets, bookings, payments and access lists that have been defined.",
          icon: "check",
        },
        {
          title: "Action in the lane",
          text: "The barrier opens, the session is recorded or the case is passed to an operator.",
          icon: "barrier",
        },
      ],
    },
    features: [
      {
        title: "Reads at entry and exit",
        text: "Cameras in each lane link the licence plate to the corresponding transit.",
      },
      {
        title: "Plate linked to the ticket",
        text: "In ticket-based car parks, the plate read can be tied to the ticket as an additional control element.",
      },
      {
        title: "Access lists",
        text: "Season ticket holders, fleets and authorised vehicles can be recognised automatically, with no other credential.",
      },
      {
        title: "Read correction",
        text: "The operator can check the image and correct an incomplete read directly in the software.",
      },
      {
        title: "Search by plate",
        text: "A vehicle's history can be retrieved by licence plate when a situation needs to be clarified.",
      },
      {
        title: "Link to payment",
        text: "The driver can find their session by entering the plate at the pay station or in a digital channel, depending on the configuration.",
      },
    ],
    benefits: [
      {
        title: "Access without physical media",
        text: "The driver does not need to keep a ticket or present a card to be recognised.",
      },
      {
        title: "An additional level of control",
        text: "The link between vehicle and transit helps to clarify situations such as lost tickets.",
      },
      {
        title: "A basis for digital services",
        text: "Bookings, season tickets and automatic payment can all rely on the licence plate.",
      },
      {
        title: "Fewer stops in the lane",
        text: "Known vehicles can pass without the driver interacting with the station.",
      },
    ],
    equipment: ["anpr-camera", "entry-terminal", "exit-terminal", "barrier", "pay-station"],
    equipmentNote,
    industries: ["airports", "retail", "offices", "residential", "logistics", "hospitals"],
    related: ["free-flow", "ticketless", "digital"],
    cta: {
      title: "Have your lanes assessed for plate reading",
      text: "Camera position and lane geometry matter. Request a site assessment and a demonstration of the reading flow.",
    },
  },
  {
    id: "ticketless",
    slug: "ticketless-parking",
    name: "Ticketless Parking",
    short:
      "The licence plate or a digital credential (QR code, card) replaces the paper ticket. Barriers can stay in place.",
    metaTitle: "Ticketless Parking Systems",
    metaDescription:
      "Ticketless parking: the licence plate, a QR code or a card replaces the paper ticket, with payment at a pay station or online.",
    hero: {
      eyebrow: "Ticketless",
      title: "Parking without a paper ticket",
      lead: "The driver is recognised by licence plate or by a digital credential. The session lives in the system, not on something that can be lost.",
    },
    overview: [
      "In a ticketless car park, the paper ticket is replaced by the licence plate or by a digital credential such as a QR code or a card. The driver is recognised at entry and the parking session is opened directly in the system, with no physical medium that can be lost or damaged.",
      "Barriers can remain in operation: what changes compared with the conventional model is the method of identification, not necessarily the physical control of access. At exit, the system recognises the vehicle or the credential again, checks the payment or the access right and opens the barrier, without the driver inserting a ticket.",
      "The model suits car parks with regular users and those that want to reduce their reliance on consumables. Depending on the equipment configuration, it can sit alongside the conventional ticket in the same lane, kept for occasional visitors or as a fallback when a vehicle cannot be identified.",
    ],
    flow: {
      title: "The ticketless journey",
      steps: [
        {
          title: "Identification at entry",
          text: "The camera reads the licence plate, or the driver presents a QR code or a card.",
          icon: "camera",
        },
        {
          title: "Session opened",
          text: "The system records the entry and links the session to the plate or the digital credential.",
          icon: "server",
        },
        {
          title: "Payment",
          text: "The driver pays at a pay station or online, finding the session by plate or by code.",
          icon: "phone",
        },
        {
          title: "Recognition at exit",
          text: "The vehicle or credential is recognised, the payment is checked and the barrier opens.",
          icon: "barrier",
        },
      ],
    },
    features: [
      {
        title: "The plate replaces the ticket",
        text: "The licence plate read at entry stands in for the ticket throughout the stay.",
      },
      {
        title: "QR codes",
        text: "Bookings and invitations can be issued as QR codes, read at the entry and exit stations.",
      },
      {
        title: "Cards and tags",
        text: "Season ticket holders and staff can use cards or tags read in the lane.",
      },
      {
        title: "Pay by plate",
        text: "At the pay station, the driver finds their session by entering the licence plate.",
      },
      {
        title: "Alongside the ticket",
        text: "Where needed, the same lane can also issue tickets for occasional visitors.",
      },
      {
        title: "Digital validations",
        text: "Discounts offered by retailers or hosts can be applied directly to the session, with no ticket to stamp.",
      },
    ],
    benefits: [
      {
        title: "No lost tickets",
        text: "The session is held in the system, so the situations caused by lost or unreadable tickets no longer arise.",
      },
      {
        title: "Fewer consumables",
        text: "Moving away from paper reduces the need to restock rolls and to attend to ticket printers.",
      },
      {
        title: "A simpler entry",
        text: "Identification happens automatically or with a single presentation of the credential.",
      },
      {
        title: "A link to digital services",
        text: "Bookings, season tickets and online payment use the same credential as access to the car park.",
      },
    ],
    equipment: [
      "entry-terminal",
      "exit-terminal",
      "barrier",
      "anpr-camera",
      "reader",
      "pay-station",
      "validator",
      "intercom",
    ],
    equipmentNote,
    industries: ["offices", "hotels", "hospitals", "retail", "residential", "universities"],
    related: ["anpr", "parcs", "digital"],
    cta: {
      title: "Plan the move to ticketless access",
      text: "We show you how the ticketless model can be introduced in your car park and what equipment each lane needs.",
    },
  },
  {
    id: "payments",
    slug: "automated-payment-systems",
    name: "Automated Payment Systems",
    short:
      "Pay stations, pay-at-exit and digital channels, all linked to the same parking session and the same reports.",
    metaTitle: "Automated Payment Systems for Car Parks",
    metaDescription:
      "Automatic pay stations, pay-at-exit, mobile payment and validations, connected to the car park management software.",
    hero: {
      eyebrow: "Payments",
      title: "Payment where it is easiest for the driver",
      lead: "At the pay station, at the exit or on a phone: every payment is tied to the parking session and reaches the same reports.",
    },
    overview: [
      "Payment is the point at which a stay becomes revenue, so it needs to be easy to find, easy to understand and correctly recorded. Automated payment systems cover the pay stations in the car park, payment directly at the exit and digital channels, all connected to the same management software.",
      "Depending on the configuration, pay stations can accept cash, cards and contactless payments, and drivers can also pay on their phone before they reach the exit. The payment methods actually available and the payment processor are established for each project, together with the client.",
      "Every payment is tied to a parking session and appears in the operator's reports, whichever channel it was made through. Validations granted by retailers or other parties can reduce or cover the charge, according to the rules defined in the system.",
    ],
    flow: {
      title: "From tariff to confirmation",
      steps: [
        {
          title: "Session identified",
          text: "The driver scans the ticket or QR code, or enters the licence plate.",
          icon: "ticket",
        },
        {
          title: "Charge calculated",
          text: "The system applies the current tariff and any validations or discounts.",
          icon: "server",
        },
        {
          title: "Payment",
          text: "The amount is paid by the chosen method, from those available in the car park's configuration.",
          icon: "card",
        },
        {
          title: "Confirmation",
          text: "The payment is recorded against the session and becomes visible in the management software.",
          icon: "check",
        },
        {
          title: "Exit",
          text: "At the exit, the system recognises the paid session and opens the barrier.",
          icon: "barrier",
        },
      ],
    },
    features: [
      {
        title: "Automatic pay stations",
        text: "Placed in the pedestrian areas of the car park, they allow payment before the driver returns to the vehicle.",
      },
      {
        title: "Pay at exit",
        text: "Exit stations can be equipped for card payment directly in the lane, depending on the configuration.",
      },
      {
        title: "Mobile payment",
        text: "The driver can pay on their phone before leaving, if the service is included in the project.",
      },
      {
        title: "Validations",
        text: "Retailers, hotels or other hosts can grant discounts through validators or a web portal.",
      },
      {
        title: "Flexible tariffs",
        text: "Tariffs by time band, day or user category are configured in the software.",
      },
      {
        title: "Assisted payment",
        text: "Where a staffed point is kept, payment can be taken with handheld fee-calculation devices.",
      },
    ],
    benefits: [
      {
        title: "More options for the driver",
        text: "Each user chooses the channel that suits them, without depending on a single payment point.",
      },
      {
        title: "A clear record of revenue",
        text: "Payments from every channel reach the same reports, linked to parking sessions.",
      },
      {
        title: "Less cash to handle",
        text: "Electronic and digital payments can reduce the volume of cash handled in the car park.",
      },
      {
        title: "Fewer hold-ups at the exit",
        text: "Paying before reaching the lane shortens the interaction at the exit.",
      },
    ],
    equipment: ["pay-station", "exit-terminal", "validator", "handheld", "reader"],
    equipmentNote,
    industries: ["retail", "airports", "hospitals", "hotels", "municipalities", "stations"],
    related: ["parcs", "digital", "software"],
    cta: {
      title: "Decide on the right payment channels",
      text: "Tell us how your users pay today. We will propose a mix of pay stations and digital channels that matches the real flows.",
    },
  },
  {
    id: "guidance",
    slug: "parking-guidance-systems",
    name: "Parking Guidance Systems",
    short:
      "Occupancy detection by bay or by zone, with dynamic signage that leads drivers to free spaces.",
    metaTitle: "Parking Guidance Systems",
    metaDescription:
      "Parking guidance: bay or zone occupancy sensors, variable message signs and occupancy data for the operator.",
    hero: {
      eyebrow: "Guidance",
      title: "Drivers find a free space without searching",
      lead: "Sensors detect occupancy and dynamic signs show where spaces are available, from the entrance to the right aisle.",
    },
    overview: [
      "A guidance system shows drivers where free spaces are before they start looking for them. Sensors detect occupancy at bay or zone level, and variable message signs display availability and point the way, from the car park entrance to the right level or aisle.",
      "Detection can be done individually, for each bay, or by counting the vehicles that enter and leave a zone. The choice depends on the structure of the car park, the level of detail required and the budget. Where individual detection is used, overhead indicator lights can show the status of each bay.",
      "Occupancy data does not stay on the signs. It can be passed to the management software, where the operator follows how full the car park is by zone and by period and can use that information in decisions about tariffs, zone allocation or signage.",
    ],
    flow: {
      title: "From sensor to sign",
      steps: [
        {
          title: "Occupancy detected",
          text: "Sensors establish whether a bay is free or occupied, or count the vehicles in a zone.",
          icon: "sensor",
        },
        {
          title: "Data centralised",
          text: "The information reaches the guidance system, which updates the number of free spaces.",
          icon: "server",
        },
        {
          title: "Availability displayed",
          text: "Dynamic signs show the free spaces by level, zone and aisle.",
          icon: "sign",
        },
        {
          title: "Driver directed",
          text: "The driver follows the signs and goes straight to a zone with spaces available.",
          icon: "car",
        },
        {
          title: "Occupancy analysed",
          text: "The operator follows how the car park fills over time and by zone.",
          icon: "chart",
        },
      ],
    },
    features: [
      {
        title: "Single-bay detection",
        text: "Individual sensors report the status of each parking bay.",
      },
      {
        title: "Zone counting",
        text: "For whole levels or zones, occupancy can be calculated from entries and exits.",
      },
      {
        title: "Variable message signs",
        text: "They display the number of free spaces and the direction, at the entrance and at decision points along the route.",
      },
      {
        title: "Indicator lights",
        text: "In configurations with individual detection, overhead lights show from a distance where a bay is free.",
      },
      {
        title: "Bay categories",
        text: "Bays for disabled users, families or electric vehicles can be highlighted and tracked separately.",
      },
      {
        title: "Data for the software",
        text: "Occupancy can be integrated into the management software and, depending on the project, passed to other systems.",
      },
    ],
    benefits: [
      {
        title: "Less time spent searching",
        text: "Drivers are led to available spaces rather than circulating through the car park at random.",
      },
      {
        title: "More orderly circulation",
        text: "Traffic inside the car park is distributed towards the zones with free spaces.",
      },
      {
        title: "More balanced use of zones",
        text: "Less visible zones become easier to find when they are signed as having free spaces.",
      },
      {
        title: "Visibility of occupancy",
        text: "The operator knows at any moment how full the car park is and can follow the trend over time.",
      },
    ],
    equipment: ["bay-sensor", "signage"],
    equipmentNote,
    industries: ["retail", "airports", "hospitals", "municipalities", "stations", "venues"],
    related: ["software", "smart-city", "ev"],
    cta: {
      title: "Choose the right level of detection",
      text: "By bay or by zone: we look at the structure of your car park and propose a guidance solution to match.",
    },
  },
  {
    id: "software",
    slug: "parking-management-software",
    name: "Parking Management Software",
    short:
      "One interface for real-time monitoring, tariffs, season tickets, remote assistance and reports.",
    metaTitle: "Parking Management Software",
    metaDescription:
      "Parking management software: real-time monitoring, tariffs, season tickets, remote assistance, reports and integration interfaces.",
    hero: {
      eyebrow: "Software",
      title: "The whole car park in one interface",
      lead: "Lanes, payments, occupancy and equipment status are visible in real time, and tariffs and access rights are managed from the same place.",
    },
    overview: [
      "The management software is where every component of the car park comes together. Lanes, pay stations, cameras, signs and intercoms all report here, and the operator sees transits, transactions, occupancy and the status of each device in real time, without consulting several separate applications.",
      "The same interface is used to configure tariffs, manage season tickets and access rights, and assist drivers in the lane. An operator can take an intercom call, view the image from the lane and open the barrier or correct a plate that was read wrongly.",
      "Data can be followed on dashboards and exported for analysis. Through programming interfaces, the software can be connected to other systems, such as guidance or payments; the integrations available are confirmed for each project, as is the deployment model, in the cloud or on local infrastructure.",
    ],
    flow: {
      title: "How the control room works",
      steps: [
        {
          title: "Events collected",
          text: "Equipment in the car park sends transits, payments and its own status to the software.",
          icon: "server",
        },
        {
          title: "Real-time monitoring",
          text: "The operator follows the lanes, video images, occupancy and any alerts.",
          icon: "camera",
        },
        {
          title: "Remote assistance",
          text: "On an intercom call, the operator sees the situation and can act on the lane.",
          icon: "phone",
        },
        {
          title: "Rules managed",
          text: "Tariffs, season tickets and access rights are updated from the same interface.",
          icon: "ticket",
        },
        {
          title: "Reporting",
          text: "Dashboards and exports show how revenue and occupancy change over time.",
          icon: "chart",
        },
      ],
    },
    features: [
      {
        title: "Real-time monitoring",
        text: "Lanes, displays, occupancy, transactions and equipment status are followed on a single screen.",
      },
      {
        title: "Remote intervention",
        text: "The operator can answer the intercom, open a barrier or correct a licence plate without going to the lane.",
      },
      {
        title: "Operator-configurable tariffs",
        text: "The tariff structure is defined and changed in the software, by time band, zone or category.",
      },
      {
        title: "Season tickets and access rights",
        text: "Season ticket holders and user groups receive their own rules for access, validity and charging.",
      },
      {
        title: "Dashboards and export",
        text: "Operational indicators are displayed live, and the data can be exported for analysis.",
      },
      {
        title: "Integration interfaces",
        text: "The software can exchange data with guidance systems, payment processors and other applications, depending on the project.",
      },
    ],
    benefits: [
      {
        title: "A single view of the car park",
        text: "Information on access, payments and equipment is brought together rather than split across separate systems.",
      },
      {
        title: "Incidents handled from the control room",
        text: "The operator sees what is happening in the lane and can step in directly, without sending staff to the spot.",
      },
      {
        title: "Independence in day-to-day management",
        text: "Tariffs and access rights can be adjusted by the operator's own team from the administration interface.",
      },
      {
        title: "Decisions supported by data",
        text: "Occupancy and transaction history helps with planning tariffs, staffing and maintenance.",
      },
    ],
    equipment: [
      "entry-terminal",
      "exit-terminal",
      "pay-station",
      "anpr-camera",
      "intercom",
      "signage",
    ],
    equipmentNote,
    industries: ["airports", "retail", "hospitals", "municipalities", "offices", "hotels"],
    related: ["cloud", "parcs", "guidance"],
    cta: {
      title: "Request a software demonstration",
      text: "We show you how lanes are monitored, how a tariff is configured and what the reports look like, using a scenario close to your own car park.",
    },
  },
  {
    id: "digital",
    slug: "digital-bookings-season-tickets",
    name: "Digital Bookings and Season Tickets",
    short:
      "Booking and payment in advance, season tickets managed online and access by QR code or licence plate.",
    metaTitle: "Digital Parking Bookings and Season Tickets",
    metaDescription:
      "Online bookings, digital season tickets, self-service accounts, guest access and web validations, recognised directly in the access lane.",
    hero: {
      eyebrow: "Digital services",
      title: "The parking space, booked before arrival",
      lead: "Drivers book, pay and manage their season ticket online, and are recognised at entry by QR code or licence plate.",
    },
    overview: [
      "Digital services move part of the relationship with the driver outside the car park. A space can be booked and paid for in advance, a season ticket can be bought and renewed online, and access is granted with a credential issued on the spot: a QR code, a numeric code or the licence plate.",
      "For the operator, these services mean fewer transactions at the counter and a clearer picture of demand. Season ticket holders can manage their own account, vehicles and payments, and hosts such as hotels or event organisers can issue access for their guests without involving the car park staff.",
      "Bookings and season tickets are recognised in the lane by the same equipment that handles the rest of the traffic, so the car park does not need a separate flow for digital users. The availability of portals and applications, and the channels through which they are offered, are established for each project.",
    ],
    flow: {
      title: "From booking to exit",
      steps: [
        {
          title: "Product chosen",
          text: "The driver chooses a booking or a season ticket online, for the period they need.",
          icon: "phone",
        },
        {
          title: "Payment and confirmation",
          text: "After paying, they receive a digital credential: a QR code, a numeric code or a registered licence plate.",
          icon: "card",
        },
        {
          title: "Access to the car park",
          text: "At entry, the credential is recognised by the station or the camera and the barrier opens.",
          icon: "qr",
        },
        {
          title: "Exit",
          text: "On departure, the system checks the booked period and applies the current tariff to any overstay.",
          icon: "barrier",
        },
        {
          title: "Account management",
          text: "The user can view their history and update their vehicles or season ticket from the account.",
          icon: "check",
        },
      ],
    },
    features: [
      {
        title: "Booking platform",
        text: "Spaces can be booked and paid for in advance, with a credential issued on confirmation.",
      },
      {
        title: "Digital season tickets",
        text: "Season tickets are bought and renewed online, with no physical card issued, depending on the configuration.",
      },
      {
        title: "Self-service account",
        text: "Users manage their details, vehicles and payments without calling on the car park staff.",
      },
      {
        title: "Guest access",
        text: "Hotels, event organisers or companies can issue access for their visitors.",
      },
      {
        title: "Web validations",
        text: "Retailers can grant discounts or free parking from a web portal, directly on the customer's session.",
      },
      {
        title: "Mobile payment before exit",
        text: "Occasional visitors can pay on their phone without going to the pay station.",
      },
    ],
    benefits: [
      {
        title: "Fewer transactions at the counter",
        text: "Issuing and renewing season tickets moves online and into the user's hands.",
      },
      {
        title: "Demand that is easier to anticipate",
        text: "Bookings show in advance how many vehicles are expected in a given period.",
      },
      {
        title: "Access without stopping at a counter",
        text: "The user arrives with a credential that is already valid and is recognised directly in the lane.",
      },
      {
        title: "A direct relationship with users",
        text: "The digital account provides a channel of communication with season ticket holders and regular customers.",
      },
    ],
    equipment: ["entry-terminal", "exit-terminal", "barrier", "anpr-camera", "reader", "validator"],
    equipmentNote,
    industries: ["airports", "hotels", "venues", "offices", "residential", "stations"],
    related: ["ticketless", "payments", "anpr"],
    cta: {
      title: "Add digital services to your car park",
      text: "We discuss which services make sense for your users: bookings, season tickets, guest access or validations.",
    },
  },
  {
    id: "ev",
    slug: "ev-charging-integration",
    name: "EV Charging Integration",
    short:
      "Charging bays managed together with the rest of the car park: guidance, access rules, tariffs and reporting.",
    metaTitle: "EV Charging Integration for Car Parks",
    metaDescription:
      "Electric vehicle charging bays integrated into the parking system: guidance, occupancy detection, access rules and shared reporting.",
    hero: {
      eyebrow: "EV charging",
      title: "Charging bays as part of the parking system",
      lead: "Charging points are signed, easy to find and managed under the same access, guidance and reporting logic as every other bay.",
    },
    overview: [
      "Bays with charging points are an increasingly important part of a car park, yet they often operate separately from the rest of the system. Integration aims to make these bays visible, easy to find and managed together with the others, under the same access, guidance and reporting logic.",
      "Depending on the equipment chosen and on the charge point operator, integration can cover several levels: signing free charging bays, highlighting them in the guidance system, dedicated access rules and tariffs, or data exchange with the charging platform. The level that is achievable is confirmed for each project.",
      "For the operator, the aim is coherent management: charging bays used by the vehicles that need them, and occupancy data available alongside the data for the rest of the car park. Electrical sizing and the choice of charging points are the subject of a specialist design.",
    ],
    flow: {
      title: "An electric vehicle's journey",
      steps: [
        {
          title: "Arrival at the car park",
          text: "The vehicle enters like any other user, with a ticket, a digital credential or its licence plate.",
          icon: "car",
        },
        {
          title: "Guidance to charging points",
          text: "Signs indicate the charging zone and, where detection is installed, the number of free bays.",
          icon: "sign",
        },
        {
          title: "Bay occupied",
          text: "The sensor registers that the charging bay is occupied and updates availability.",
          icon: "sensor",
        },
        {
          title: "Charging",
          text: "The driver starts the charging session using the method provided by the charge point operator.",
          icon: "plug",
        },
        {
          title: "Departure",
          text: "Parking is paid through the usual channels; how charging is billed depends on the integration chosen.",
          icon: "check",
        },
      ],
    },
    features: [
      {
        title: "EV bays in the guidance system",
        text: "Charging bays can be displayed as a separate category on the dynamic signs.",
      },
      {
        title: "Occupancy detection",
        text: "Sensors show whether a charging bay is free or occupied, as they do for other bays.",
      },
      {
        title: "Dedicated access rules",
        text: "Charging zones can have their own access rules, defined in the management software.",
      },
      {
        title: "Differentiated tariffs",
        text: "Parking in charging bays can have its own tariff, depending on the operator's policy.",
      },
      {
        title: "Data exchange",
        text: "Where the charging platform offers interfaces, its data can be correlated with the car park's data.",
      },
      {
        title: "Shared reporting",
        text: "Occupancy of charging bays can be followed alongside the car park's other indicators.",
      },
    ],
    benefits: [
      {
        title: "Charging bays that are easy to find",
        text: "Electric vehicle drivers are led to the charging points rather than searching the car park for them.",
      },
      {
        title: "Bays used as intended",
        text: "Signage and dedicated rules help to keep charging bays available for electric vehicles.",
      },
      {
        title: "Unified management",
        text: "The operator follows charging bays with the same tools as the rest of the car park.",
      },
      {
        title: "A basis for expansion",
        text: "Occupancy data shows how the charging points are used and supports decisions about adding more.",
      },
    ],
    equipment: ["ev-charger", "bay-sensor", "signage", "anpr-camera"],
    equipmentNote,
    industries: ["retail", "offices", "hotels", "residential", "airports", "municipalities"],
    related: ["guidance", "payments", "software"],
    cta: {
      title: "Bring charging into your car park system",
      text: "Tell us which charging points you have or are planning. We assess what level of integration is possible and what it involves.",
    },
  },
  {
    id: "smart-city",
    slug: "smart-city-parking",
    name: "Smart City Parking",
    short:
      "A city's public car parks, connected: dynamic information, digital payments and shared data for the authority.",
    metaTitle: "Smart City Parking for Public Authorities",
    metaDescription:
      "Connected public car parks: multi-site management, dynamic information, resident permits, digital payments and data for urban mobility.",
    hero: {
      eyebrow: "Smart City",
      title: "The city's car parks, seen together",
      lead: "Public car parks become a network: drivers learn from the street where spaces are free, and the authority has shared data on occupancy and revenue.",
    },
    overview: [
      "Parking is one of the parts of urban mobility that raises the most questions: where the free spaces are, what it costs, who is entitled to access. A smart city approach links public car parks, from barrier-controlled structures to park and ride sites, into a shared picture for the authority and for drivers.",
      "Technically, this means car parks connected to common management software, occupancy detection, signs that direct drivers from the street to car parks with free spaces, and digital channels for payment and permits. Through data interfaces, the information can be made available to other city systems, depending on the project.",
      "Every city has its own regulations, tariff policies and existing systems. For that reason, the architecture is defined together with the authority, starting from its mobility objectives and the infrastructure already in place, and the rules on parking control and data processing follow the applicable legislation.",
    ],
    flow: {
      title: "From the street to the space",
      steps: [
        {
          title: "Driver informed",
          text: "Signs on the approach roads show which car parks have free spaces.",
          icon: "sign",
        },
        {
          title: "Access to the car park",
          text: "The vehicle is identified at entry by ticket, digital credential or licence plate.",
          icon: "camera",
        },
        {
          title: "Payment",
          text: "The driver pays at a pay station or through a digital channel, depending on the configuration.",
          icon: "phone",
        },
        {
          title: "Data centralised",
          text: "Occupancy and transactions from every car park reach the same management platform.",
          icon: "cloud",
        },
        {
          title: "Analysis and planning",
          text: "The authority follows usage and bases its decisions on tariffs and capacity on that data.",
          icon: "chart",
        },
      ],
    },
    features: [
      {
        title: "Multi-site management",
        text: "Several car parks are monitored and configured from a single platform, with data kept separate by site.",
      },
      {
        title: "Dynamic information",
        text: "Variable message signs display car park availability and the direction to follow.",
      },
      {
        title: "Resident permits",
        text: "Residents and other categories can be given their own access rights and tariffs, managed digitally.",
      },
      {
        title: "Digital payments",
        text: "In addition to pay stations, drivers can use mobile channels, depending on the project configuration.",
      },
      {
        title: "Data interfaces",
        text: "Occupancy data can be passed to other city applications through programming interfaces.",
      },
      {
        title: "Handheld devices",
        text: "Staff on the ground can use handheld devices for fee-calculation tasks, depending on the configuration.",
      },
    ],
    benefits: [
      {
        title: "Less traffic searching for a space",
        text: "Drivers who are informed in advance go straight to a car park with free spaces.",
      },
      {
        title: "A shared picture of the car parks",
        text: "The authority sees occupancy and revenue for every site in the same place.",
      },
      {
        title: "Tariff policies that are easier to apply",
        text: "Tariffs and user categories are managed centrally and can be adapted by zone.",
      },
      {
        title: "Data for mobility planning",
        text: "Usage history supports decisions on capacity, tariffs and the link with public transport.",
      },
    ],
    equipment: ["signage", "anpr-camera", "bay-sensor", "pay-station", "barrier", "handheld"],
    equipmentNote,
    industries: ["municipalities", "stations", "tourism", "venues", "universities"],
    related: ["guidance", "cloud", "digital"],
    cta: {
      title: "Discuss the city's parking strategy",
      text: "We start from the existing car parks and the mobility objectives, then define the implementation stages together.",
    },
  },
  {
    id: "logistics",
    slug: "logistics-parking",
    name: "Parking for Logistics",
    short:
      "Access control for lorries and fleets: identification at the gate, dedicated zones and a record of each stay.",
    metaTitle: "Parking and Access Systems for Logistics",
    metaDescription:
      "Access control for logistics parks and terminals: plate recognition at the gate, lists of expected vehicles and a record of each stay.",
    hero: {
      eyebrow: "Logistics",
      title: "The gate as part of the operation",
      lead: "Lorries are identified at the gate, directed to the right zone and recorded for the whole of their stay.",
    },
    overview: [
      "In a logistics park or at a terminal, parking is not a service for visitors but a part of the operational flow. Lorries need to be identified at the gate, directed to the right zone and recorded for the whole of their stay, without the gate turning into a bottleneck.",
      "Access control equipment, licence plate recognition and management software can be configured for this setting: lists of expected vehicles, access rights by zone, a record of entry and exit times. Lanes and equipment are sized for heavy vehicles, following the site assessment.",
      "Through programming interfaces, access data can be correlated with the systems the logistics operator already uses, for example for scheduling arrivals. Whether these integrations are possible, and how far they go, depends on the existing systems and is established for each project together with the client's team.",
    ],
    flow: {
      title: "From the gate to the allocated zone",
      steps: [
        {
          title: "Arrival announced",
          text: "The expected vehicle is registered in the system in advance, with its licence plate.",
          icon: "truck",
        },
        {
          title: "Identification at the gate",
          text: "The camera reads the plate and the system compares it with the list of authorised vehicles.",
          icon: "camera",
        },
        {
          title: "Access",
          text: "The barrier opens for authorised vehicles; other cases are handled over the intercom.",
          icon: "barrier",
        },
        {
          title: "Direction",
          text: "Signage indicates the allocated waiting or parking zone.",
          icon: "sign",
        },
        {
          title: "Exit and record",
          text: "On departure, the system closes the session and keeps the entry and exit times.",
          icon: "server",
        },
      ],
    },
    features: [
      {
        title: "Plate recognition at the gate",
        text: "Vehicles are identified by licence plate, without the driver presenting documents at the barrier.",
      },
      {
        title: "Lists of expected vehicles",
        text: "Announced vehicles can be entered in advance and recognised automatically on arrival.",
      },
      {
        title: "Zones with different rights",
        text: "Lorries, staff and visitors can have separate access points, zones and rules.",
      },
      {
        title: "Assistance by intercom",
        text: "Drivers who are not identified automatically contact an operator, who can decide remotely.",
      },
      {
        title: "Record of each stay",
        text: "Entry and exit times are kept for each vehicle and can be exported.",
      },
      {
        title: "Integration with operational systems",
        text: "Access data can be passed to the logistics operator's applications, depending on the interfaces available.",
      },
    ],
    benefits: [
      {
        title: "Fewer manual operations at the gate",
        text: "Known vehicles pass without repeated checks by staff.",
      },
      {
        title: "A clear record of vehicles on site",
        text: "The operator knows which vehicles are on site and since when.",
      },
      {
        title: "Separate flows",
        text: "Heavy traffic, staff and visitors can be routed through different access points and zones.",
      },
      {
        title: "Data for planning",
        text: "The history of arrivals and lengths of stay supports the organisation of activity on site.",
      },
    ],
    equipment: [
      "anpr-camera",
      "barrier",
      "entry-terminal",
      "exit-terminal",
      "intercom",
      "reader",
      "signage",
    ],
    equipmentNote,
    industries: ["logistics", "airports", "stations"],
    related: ["anpr", "software", "cloud"],
    cta: {
      title: "Review the flow at your gate",
      text: "Describe your vehicle types, the number of access points and the systems you use. We will propose a configuration suited to the site.",
    },
  },
  {
    id: "cloud",
    slug: "centralised-cloud-management",
    name: "Centralised Cloud Management",
    short:
      "Several car parks on one platform: monitoring, configuration and consolidated reports, with data kept separate by site.",
    metaTitle: "Centralised Cloud Management for Car Parks",
    metaDescription:
      "A central platform for several car parks: unified monitoring, remote configuration, data kept separate by site and consolidated reports.",
    hero: {
      eyebrow: "Cloud",
      title: "Every car park on one platform",
      lead: "The operator monitors and configures every site from the same place, and each team sees only the data that concerns it.",
    },
    overview: [
      "When an operator runs several car parks, each with its own server and its own reports, the overall picture is hard to assemble. Centralised management brings every site onto a single platform, with the same tools for monitoring, configuration and reporting, wherever the car park happens to be.",
      "Each site's data can be kept separate, so that local teams, owners or partners see only what concerns them, while the operator keeps the overall view. Tariffs, season tickets and access rights can be managed centrally and applied to one car park or to several.",
      "The deployment model is established for each project: in the cloud or on the client's local infrastructure. The choice takes account of security requirements, the connectivity of the sites and the organisation's IT policies, and integrations with other systems are confirmed at the same stage.",
    ],
    flow: {
      title: "How the sites are linked",
      steps: [
        {
          title: "Car parks connected",
          text: "The equipment at each site is connected to the central platform.",
          icon: "building",
        },
        {
          title: "Data centralised",
          text: "Transits, payments, occupancy and equipment status reach the same platform.",
          icon: "cloud",
        },
        {
          title: "Unified monitoring",
          text: "The operator follows every site and can move from the overall view down to a specific lane.",
          icon: "chart",
        },
        {
          title: "Remote administration",
          text: "Tariffs and access rights are configured centrally and applied to the chosen sites.",
          icon: "server",
        },
        {
          title: "Consolidated reporting",
          text: "Reports can be produced for one car park, a group of car parks or the whole network.",
          icon: "check",
        },
      ],
    },
    features: [
      {
        title: "Multi-site view",
        text: "Every car park is visible in a single interface, with the main indicators for each site.",
      },
      {
        title: "Data segregation",
        text: "Each site's data is kept separate, so every team has access only to its own car parks.",
      },
      {
        title: "Centralised assistance",
        text: "A single control room can take intercom calls and handle interventions for several car parks.",
      },
      {
        title: "Central configuration",
        text: "Tariffs, season tickets and access rights are defined once and applied to the sites required.",
      },
      {
        title: "Consolidated reports",
        text: "Revenue and occupancy can be compared between sites and exported for analysis.",
      },
      {
        title: "Integration interfaces",
        text: "The platform can exchange data with other systems through programming interfaces, depending on the project.",
      },
    ],
    benefits: [
      {
        title: "An overall view of the network",
        text: "The operator compares sites and can see where differences or problems arise.",
      },
      {
        title: "Fewer trips between sites",
        text: "Monitoring and some interventions are carried out remotely, from a single point.",
      },
      {
        title: "Rules applied consistently",
        text: "The same tariff and access policies can be used across every car park, with exceptions where they are needed.",
      },
      {
        title: "Gradual expansion",
        text: "New sites can be added to the same platform as the network grows.",
      },
    ],
    equipment: [
      "entry-terminal",
      "exit-terminal",
      "pay-station",
      "anpr-camera",
      "intercom",
      "signage",
    ],
    equipmentNote,
    industries: ["municipalities", "airports", "retail", "hotels", "offices", "hospitals"],
    related: ["software", "smart-city", "parcs"],
    cta: {
      title: "Bring your car parks onto one platform",
      text: "Tell us how many sites you run and which systems they use. Together we establish the deployment model and the stages of connection.",
    },
  },
];
