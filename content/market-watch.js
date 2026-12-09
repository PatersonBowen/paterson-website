// MARKET WATCH — the one file to edit to add an update.
//
// Adding an entry here and deploying publishes it: the page, its list card, the sitemap entry and
// the image (put the file in content/market-watch/images/). Titles must be "Series: Project or topic".
// With this list empty, Market Watch is not published at all.
//
// One object per update (any order; the site sorts newest first):
//
//   {
//     slug: "miami-brickell-towers-break-ground",   // web address; lowercase letters, numbers, hyphens
//     title: "Miami: Three Brickell Towers Break Ground",
//     date: "2026-10-19",                            // YYYY-MM-DD
//     updated: "2026-10-21",                         // optional, if edited later
//     market: "Miami",                               // New York, Miami, US-wide, or another US market
//     type: "Notable Projects",                      // Notable Projects | Market Update | Hiring Insight
//     summary: "One or two sentences. Shown on the list page and in Google.",
//     intro: ["Optional opening paragraph.", "Optional second paragraph."],
//     projects: [                                    // 3–5 per update; public facts only
//       {
//         name: "Project name",
//         location: "Neighborhood, City, State",
//         detail: "Size, status, and developer or contractor if publicly reported.",
//         sourceName: "Publication or press release name",
//         sourceUrl: "https://link-to-the-public-source",
//       },
//     ],
//     hiringView: ["Your view on which roles, firms and hiring this points to.", "Second paragraph if needed."],
//     linkedinUrl: "https://www.linkedin.com/...",   // optional: the original post
//   }
//
// Rules: link every project to a public source; no images unless owned or permitted;
// never imply Paterson worked on a project unless that is true.

export const ENTRIES = [
  /* ---------------------------------------------------------- 2026-12-09 */
  {
    slug: "behind-the-build-the-rolex-building-665-fifth-avenue",
    title: "Behind the Build: The Rolex Building, 665 Fifth Avenue",
    date: "2026-12-09",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-the-rolex-building-665-fifth-avenue.jpg",
    imageAlt: "Behind the Build graphic: 665 Fifth Avenue. Rolex built its own tower. Thirty storeys by David Chipperfield, with a four-floor flagship at the base. Rolex's new US headquarters. A night rendering of the pleated glass tower with its lit base",
    imageCredit: "Rendering: Rolex.",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7536462060432388096",
    summary:
      "Rolex's new 30-storey tower by David Chipperfield Architects at 665 Fifth Avenue has been lit up for the holidays ahead of opening, with a four-floor flagship at its base.",
    facts: [
      ["Development", "The Rolex Building"],
      ["Location", "665 Fifth Avenue, Midtown Manhattan"],
      ["Scale", "30 storeys"],
    ],
    intro: [
      // Confirmed (CityRealty, 23 Nov 2026): the 30-storey tower by David Chipperfield Architects switched on its holiday LED lighting; built by Pavarini McGovern for Rolex Realty Company; AAI Architects is architect of record.
      "At 53rd Street, Rolex's new tower by David Chipperfield Architects is lit up for the holidays ahead of opening.",
      // Confirmed: it replaces the building Rolex had occupied there since the 1970s; a Rolex retail flagship fills the first four floors, with offices above for Rolex and outside tenants; a restaurant and event space (top two floors, per a 2025 report).
      // CONFIRM: the 43,000 sq ft flagship size was not found in any source; CityRealty and Traded describe the old building as 12 storeys, where the post says low-rise. The post's sentence about Rolex using half the building was garbled
      // ("being utilised by Rolex will and rest leased") and is cleaned up here; that Rolex will occupy about half and lease the rest is reported (Coronet).
      "It replaces the low-rise building Rolex had occupied since the 1970s. A 43,000 sq ft flagship will fill the first four floors, with offices above and a dining and event space at the top. Rolex will use half of the building, with the rest leased.",
      "For the team delivering it, this was not a typical retail fit-out. It was a ground-up tower on one of the most valuable corners in the world, for a client that will judge every detail of the finish, beside a Fifth Avenue sidewalk that never empties.",
    ],
    team: [
      ["Client", "Rolex"],
      ["Design Architect", "David Chipperfield Architects"],
      // CONFIRM: Gardiner & Theobald as project manager is from the post; no source found names the project manager.
      ["Project Management", "Gardiner & Theobald LLC"],
      ["General Contractor", "Pavarini McGovern"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "That takes project managers and superintendents who are at home in both worlds: high-rise construction and luxury retail standards.",
      "If that is the work you do, we'd like to hear from you.",
    ],
    sources: [
      { name: "CityRealty: Fifth Avenue's new Rolex Building switches on for the holidays (November 2026)", url: "https://www.cityrealty.com/nyc/market-insight/features/future-nyc/fifth-avenue039s-new-rolex-building-switches-holidays/75506" },
      { name: "New York YIMBY: The Rolex Building Nears Completion at 665 Fifth Avenue in Midtown, Manhattan (May 2026)", url: "https://newyorkyimby.com/2026/05/the-rolex-building-nears-completion-at-665-fifth-avenue-in-midtown-manhattan.html" },
      { name: "6sqft: Rolex to open 30-story David Chipperfield-designed office tower on Fifth Avenue this fall", url: "https://www.6sqft.com/rolex-to-open-30-story-david-chipperfield-designed-office-tower-on-fifth-avenue-this-fall/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-12-07 */
  {
    slug: "open-question-one-tower-five-buildings",
    title: "Open Question: One Tower, Five Buildings?",
    date: "2026-12-07",
    market: "New York",
    type: "Open Question",
    image: "open-question-one-tower-five-buildings.jpg",
    imageAlt: "Open Question graphic: one tower, five buildings? A diagram of a tower divided into five sections of 99 units each. A 30-story tower in Downtown Brooklyn with 495 apartments has filed as five 99-unit buildings. Smart planning, or gaming the system?",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7535712009007562752",
    summary:
      "An NY1 investigation found New York City developers dividing large apartment projects into buildings of fewer than 100 units, below the point where 485-x requires a construction wage floor.",
    stats: [
      { value: "39", label: "other developments NY1 identified that appear to exceed 100 apartments but are recorded as clusters of smaller buildings.", source: "NY1 investigation, December 2026" },
      { value: "455", label: "more affordable apartments NY1 estimates those developments would have provided if treated as larger projects.", source: "NY1 analysis" },
      { value: "$42.03", label: "minimum hourly construction wage for 485-x projects of 100 or more units from 1 July 2026.", source: "New York City Comptroller" },
    ],
    intro: [
      // All figures checked on 7 Dec 2026: NY1 (3 Dec 2026, read directly), the NYC Comptroller's 485-x wage table, and trade press for the benefit term.
      // The 40-year term applies to projects of 150 units or more (35 years below that), so "up to 40 years" holds. Higher wage floors apply to 150+ unit sites in Zones A and B.
      "An NY1 investigation this week found New York City developers are dividing large apartment projects into separate buildings of fewer than 100 units.",
      "The reason is Affordable Neighborhoods for New Yorkers, the state tax incentive known as 485-x, which offers up to 40 years of tax benefits for qualifying rental construction.",
      "The distinction matters. At 100 apartments or more, projects must provide 25% affordable housing and meet construction wage requirements, with a standard minimum of $42.03 an hour. Projects with fewer than 100 apartments must provide 20% affordable housing, but are exempt from the construction wage requirement.",
      "One example reported by NY1 is a 30-story rental development in Downtown Brooklyn with 495 apartments. It is marketed as one residential development, but Department of Buildings records list it as five separate 99-unit buildings, each with its own address, walls, entrances and elevator banks.",
      "NY1 identified 39 other developments across the five boroughs that appear to exceed 100 apartments but are recorded as clusters of smaller buildings.",
      "Its analysis also found that only four projects with more than 99 units have been identified under the programme since 2024. Had the 39 developments been treated as larger projects, NY1 estimates they would have provided another 455 affordable apartments.",
      "Both sides have made their positions clear. The Building and Construction Trades Council called the approach a scheme, while a lawyer representing dozens of developers argued that the construction wage requirements are an overreach.",
    ],
    hiringHeading: "The Open Question",
    hiringView: [
      "There is a legitimate argument on both sides. Construction costs and labour requirements have a direct impact on project viability, but a tax incentive designed to encourage affordable housing should also be judged on the housing it actually delivers.",
      "If developers are consistently structuring projects around a 99-unit threshold, is that smart planning within the rules, or evidence that the programme is incentivising the wrong outcomes?",
    ],
    sources: [
      { name: "NY1: How developers use a loophole in the state's tax program (December 2026)", url: "https://ny1.com/nyc/all-boroughs/news/2026/12/03/99-apartments-vs-100-the-difference-1-apartment-makes-in-constructing-new-residential-buildings" },
      { name: "New York City Comptroller: 485-x construction wage rates", url: "https://comptroller.nyc.gov/services/for-the-public/workers-rights/485-x/" },
      { name: "Commercial Observer: Wage Rules Under New York's 485x Incentive Could Delay Development (November 2024)", url: "https://commercialobserver.com/2024/11/485x-new-york-city/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-12-04 */
  {
    slug: "behind-the-build-the-shore-club-private-collection",
    title: "Behind the Build: The Shore Club Private Collection",
    date: "2026-12-04",
    market: "Miami",
    type: "Behind The Build",
    image: "behind-the-build-the-shore-club-private-collection.jpg",
    imageAlt: "Behind the Build graphic: Shore Club, Miami Beach. Topped out. Frame complete, envelope and fit-out are next. A rendering of the curved, white-edged 20-storey tower with wavy balconies beside the beach",
    imageCredit: "Rendering: Witkoff / Robert A.M. Stern Architects.",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7534692018267099136",
    summary:
      "Witkoff and Monroe Capital confirmed on 1 December that the 20-storey tower at The Shore Club Private Collection in Miami Beach has topped out, with completion set for 2028.",
    facts: [
      ["Development", "The Shore Club Private Collection"],
      ["Milestone", "Topped Out"],
      ["Location", "1901 Collins Avenue, Miami Beach"],
    ],
    intro: [
      // Confirmed: topping out announced 1 December 2026 by Witkoff and Monroe Capital, 20 storeys, completion in 2028 (The American Developer, Urbanize Miami).
      // CONFIRM: 175 feet. Urbanize Miami gives it as the project's beach frontage; The American Developer gives it as the building's height. The post says frontage and is followed here.
      "Twenty storeys, 175 feet of direct Atlantic frontage, and one of the most watched sites on Miami Beach. On 1 December, Witkoff and Monroe Capital confirmed that the tower at The Shore Club Private Collection had topped out. Completion is set for 2028.",
      // Confirmed: the foundation pour ran more than 15 continuous hours, about 1,100 cubic yards, two pump trucks and 140 concrete trucks (Witkoff and Monroe announcement, via trade press).
      // CONFIRM: Coastal Construction Company as the contractor is from the post; no source found names the general contractor.
      "Getting here started underground. Coastal Construction poured the tower's foundation in a single session lasting more than 15 hours: roughly 1,100 cubic yards of concrete, two pump trucks and a convoy of 140 concrete trucks.",
      // Confirmed: 49 residences across the tower, the landmarked 1939 Art Deco Cromwell House and a Beach House. CONFIRM: the three-acre site and the tower home sizes (about 1,900 to more than 10,000 sq ft)
      // are from the post; no source gave either. Urbanize Miami describes the residences as two- to six-bedroom layouts.
      "Above ground, it's really three projects in one. A new tower, the 1939 Art Deco Cromwell House being restored and reimagined as residences, and a single-family Beach House, all on one three-acre beachfront site. Together they deliver 49 private residences, with tower homes from about 1,900 to more than 10,000 sq ft.",
      // CONFIRM: that this is Robert A.M. Stern Architects' first oceanfront project is from the post; no source found states it.
      "It is also Robert A.M. Stern Architects' first oceanfront project.",
      "The hard part is not any single building. It is running new construction beside a historic restoration on the same tight beachfront, with different structures, trades and sequencing competing for the same space. With the frame up, the envelope, MEP and fit-out come next.",
    ],
    team: [
      ["Developers", "The Witkoff Group, Monroe Capital LLC"],
      ["Architect", "RAMSA | Robert A.M. Stern Architects"],
      // CONFIRM: Kobi Karp as collaborating architect and Coastal Construction as general contractor are from the post; neither was named in the sources read.
      ["Collaborating Architect", "Kobi Karp Architecture & Interior Design"],
      ["General Contractor", "Coastal Construction Company"],
      ["Hospitality Partner", "Auberge Collection"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "That kind of coordination depends on superintendents, project managers and MEP leaders who have run new-build and restoration work side by side.",
      "If that's you, we'd like to hear from you.",
    ],
    sources: [
      { name: "The American Developer: Shore Club Tops Out 20 Stories in Miami Beach, $120M Penthouse (December 2026)", url: "https://theamericandeveloper.com/news/shore-club-private-collection-tops-out-20-story-miami-beach-120m-penthouse/" },
      { name: "Urbanize Miami: Construction tops out on 20-story Shore Club Private Collection tower in Miami Beach (December 2026)", url: "https://miami.urbanize.city/post/construction-tops-out-20-story-shore-club-private-collection-tower-miami-beach" },
      { name: "Traded: Witkoff, Monroe Complete Foundation Pour at Shore Club Private Collection on Miami Beach", url: "https://traded.co/blog/witkoff-monroe-complete-foundation-pour-at-shore-club-private-collection-on-miami-beach/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-12-01 */
  {
    slug: "behind-the-build-242-east-71st-street",
    title: "Behind the Build: 242 East 71st Street, Upper East Side",
    date: "2026-12-01",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-242-east-71st-street.jpg",
    imageAlt: "Behind the Build graphic: 242 East 71st, Upper East Side. $145M, Avdoo's construction loan for a 22-storey condo tower. 50 residences, 2 to 4 bedrooms, with completion anticipated in 2028, beside a white line sketch of the tower",
    imageCredit: "Sketch: Robert A.M. Stern Architects / Avdoo.",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7533561462364016640",
    summary:
      "Avdoo has secured a $145 million construction loan from Valley National Bank for 242 East 71st Street, a 22-storey tower of 50 condominiums on the Upper East Side.",
    facts: [
      ["Development", "242 East 71st Street"],
      ["Construction Financing", "$145 Million"],
      ["Location", "Second Avenue and East 71st Street, Lenox Hill, Upper East Side"],
    ],
    intro: [
      // The $145 million loan from Valley National Bank (The Real Deal, 9 Nov 2026; Multi-Housing News) and that it is the developer's first Upper East Side project are reported.
      // These and the build facts below were checked through search results; The Real Deal, Multi-Housing News and New York YIMBY pages could not be opened directly.
      "In November, Avdoo & Partners Development secured a $145 million construction loan from Valley National Bank for 242 East 71st Street, marking the developer's first project on the Upper East Side.",
      // Reported: 22 storeys, 50 condominiums, ground-floor retail, enclosed parking, Robert A.M. Stern Architects, a limestone facade, Juliet balconies and setbacks with terraces.
      // CONFIRM: arched and bay windows are from the post. One CityRealty article and an earlier New York YIMBY piece name JFA Architects & Engineers.
      "Designed by Robert A.M. Stern Architects, the 22-storey tower will deliver 50 luxury condominiums above ground-floor retail and enclosed parking. The design draws on the firm's signature classical aesthetic, with a limestone façade, arched windows, bay windows, Juliet balconies and a series of upper-level setbacks creating private terraces.",
      // Reported: the $52 million site price, demolition complete by October 2025, ground broken April 2026, excavation and piling by June 2026, sales in 2027 and completion in 2028 (summer, per New York YIMBY).
      // CONFIRM: that the site was acquired in 2025, and Compass Development Marketing Group as sales firm, are from the post; no source found names the sales firm.
      "Avdoo acquired the site for $52 million in 2025, completing demolition in October of that year. Ground was broken in April 2026, with excavation and piling progressing by June. Sales are expected to launch in 2027 through Compass Development Marketing Group, with completion anticipated in 2028.",
      // CONFIRM: 171 new development condominiums on the Upper East Side at the end of October, average asking prices close to $3,300 per sq ft and a rise of more than 40% are from the post; no source was found.
      "The project enters a tight Upper East Side new development market. At the end of October, the neighbourhood had 171 new development condominiums on the market, with average asking prices close to $3,300 per sq ft, up more than 40% on a year earlier.",
      "Located steps from the 72nd Street Q station, the development occupies a tight corner site where construction logistics, excavation and façade detailing will all demand careful coordination.",
    ],
    team: [
      ["Developer", "Avdoo"],
      ["Architect", "RAMSA | Robert A.M. Stern Architects"],
      // CONFIRM: Alyssa Kapito Interiors and Compass Development Marketing Group are from the post; no source found names either.
      ["Interior Design", "Alyssa Kapito Interiors"],
      ["Lender", "Valley Bank"],
      ["Sales & Marketing", "Compass Development Marketing Group"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "Projects of this calibre rely on experienced project managers, superintendents and construction professionals who understand the demands of delivering high-end residential buildings in New York.",
      "If that is the work you do, we'd like to hear from you.",
    ],
    sources: [
      { name: "The Real Deal: Avdoo nabs $145M construction loan for Upper East Side development (November 2026)", url: "https://therealdeal.com/new-york/2026/11/09/avdoo-nabs-145m-loan-for-upper-east-side-condo/" },
      { name: "Multi-Housing News: Avdoo Lands $145M for Upper East Side Condo Project", url: "https://www.multihousingnews.com/avdoo-lands-145m-for-upper-east-side-condo-project/" },
      { name: "New York YIMBY: RAMSA's 242 East 71st Street Breaks Ground (April 2026)", url: "https://newyorkyimby.com/2026/04/ramsas-242-east-71st-street-breaks-ground-on-manhattans-upper-east-side.html" },
      { name: "New York YIMBY: Excavation Progresses for RAMSA's 242 East 71st Street (June 2026)", url: "https://newyorkyimby.com/2026/06/excavation-progresses-for-ramsas-242-east-71st-street-on-manhattans-upper-east-side.html" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-24 */
  {
    slug: "behind-the-build-101-franklin-tribeca",
    title: "Behind the Build: 101 Franklin, Tribeca",
    date: "2026-11-24",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-101-franklin-tribeca.jpg",
    imageAlt: "Behind the Build graphic: 101 Franklin, Tribeca. A $305 million construction loan to build a stripped 1948 office frame into 72 luxury condos, with residences priced from $4 million to $20 million and 21 storeys, shown in two red-brick renderings",
    imageCredit: "Rendering: Steven Harris Architects.",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7530984497249411073",
    summary:
      "Apollo has provided a $305 million construction loan, arranged by Newmark, to turn a former government office building at 101 Franklin in Tribeca into 72 luxury condominiums.",
    facts: [
      ["Development", "101 Franklin"],
      ["Construction Financing", "$305 Million"],
      ["Location", "Franklin and Church Streets, Tribeca, Manhattan"],
    ],
    intro: [
      // Confirmed (Newmark press release, 23 Nov 2026; REBusinessOnline): the $305 million loan from Apollo, arranged by Newmark for Skylight Real Estate Partners, Cannon Hill Capital Partners and TPG,
      // described as among the largest construction loans for a luxury condominium development in New York City this year.
      "Apollo has provided a $305 million construction loan for 101 Franklin, with Newmark arranging the financing. Newmark describes it as one of the largest construction loans for a luxury condominium development in New York City this year.",
      // CONFIRM: the 1948 build date, the former Human Resources Administration and Department of Social Services use, the vacancy since 2017 and the strip-back to a concrete frame are from the post;
      // none of the sources that could be read (Newmark release, REBusinessOnline, securities.io) states the building's history.
      "Originally built in 1948, the building once housed New York City's Human Resources Administration and Department of Social Services. Vacant since 2017, it has since been stripped back to its concrete frame.",
      // Confirmed: 72 residences in two- to five-bedroom layouts. CONFIRM: 21 storeys and four added floors are from the post and the graphic; one search summary says a 23-story building. The $4 million to $20 million price range
      // is reported but was not found on a page that could be read; Corcoran Sunshine Marketing Group as sales firm is from the post, and no source found names a sales firm.
      "Skylight Real Estate Partners, Cannon Hill Capital Partners and TPG are transforming the former government building into a 21-storey residential development, adding four floors to the existing structure and delivering 72 two- to five-bedroom condominiums. Reported pricing ranges from $4 million to $20 million, with Corcoran Sunshine Marketing Group handling sales.",
      // CONFIRM: the 2,800 new development units at the end of August, the lowest level since 2014, is reported by one source; a later Q3 report put inventory at 3,027 units.
      // "Tribeca's largest new development project in a decade" is from the post; no source found makes that claim.
      "The timing reflects a constrained market. Manhattan ended August with approximately 2,800 new development units available, the lowest level since 2014. At 72 residences, 101 Franklin is also Tribeca's largest new development project in a decade.",
      "Adding new floors and an entirely new façade to a postwar concrete structure, while introducing modern residential services into floor plates originally designed for government offices, presents a very different discipline from ground-up construction.",
    ],
    team: [
      ["Developers", "Skylight Real Estate Partners, Cannon Hill Capital Partners, TPG"],
      ["Lender", "Apollo Global Management, Inc."],
      ["Debt Advisor", "Newmark"],
      ["Design Architect", "Steven Harris Architects LLP"],
      ["Executive Architect", "Hill West Architects"],
      ["Interior Design", "Rees Roberts + Partners (RRP)"],
      // CONFIRM: Corcoran Sunshine Marketing Group is from the post; no source found names a sales and marketing firm.
      ["Sales & Marketing", "Corcoran Sunshine Marketing Group"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "Projects like this rely on project managers, superintendents and MEP leadership who are as comfortable working with existing structures as they are delivering new ones.",
      "If that is the work you do, we would like to hear from you.",
    ],
    sources: [
      { name: "Newmark: Newmark Arranges $305 Million Construction Loan for Luxury Condominium Development at 101 Franklin in Tribeca (November 2026)", url: "https://www.nmrk.com/insights/press-releases/newmark-arranges-305-million-construction-loan-for-luxury-condominium-development-at-101-franklin-in-tribeca" },
      { name: "REBusinessOnline: Partnership Receives $305M in Construction Financing for Manhattan Multifamily Project (November 2026)", url: "https://rebusinessonline.com/partnership-receives-305m-in-construction-financing-for-manhattan-multifamily-project/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-23 */
  {
    slug: "behind-the-build-oppenheimer-headquarters-32-old-slip",
    title: "Behind the Build: Oppenheimer Headquarters, 32 Old Slip",
    date: "2026-11-23",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-oppenheimer-headquarters-32-old-slip.jpg",
    imageAlt: "Behind the Build graphic: Oppenheimer, 32 Old Slip. $66M to fit out 220,000 sq ft for a new Financial District headquarters. 1.9% Midtown prime office vacancy and 18.2% US office vacancy, over a view of Lower Manhattan towers",
    imageCredit: "Photo: Wikimedia Commons, CC BY-SA. Data: CBRE, Q3 2026.",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7530614317595910145",
    summary:
      "Oppenheimer & Co. is moving its headquarters to 32 Old Slip, where a $66 million fit-out of around 220,000 sq ft across six floors targets a phased move-in from early 2028.",
    facts: [
      ["Development", "Oppenheimer & Co. Headquarters"],
      ["Value", "$66 Million"],
      ["Location", "32 Old Slip, Financial District, Manhattan"],
    ],
    intro: [
      // Confirmed (Oppenheimer press release, 9 Nov 2026): the move from 85 Broad Street to 32 Old Slip, roots at 2 Wall Street in 1881, about 220,000 sq ft across six full floors of the 36-story building,
      // a dedicated conference center and expanded hospitality spaces, Gensler, and a phased move-in targeted to begin in the first quarter of 2028. "A few blocks" from 2 Wall Street is from the post.
      "Oppenheimer & Co. is moving its headquarters from 85 Broad Street to 32 Old Slip, staying in Lower Manhattan a few blocks from 2 Wall Street, where the firm's roots date back to 1881.",
      // Confirmed: the roughly $66 million investment by RXR and Oppenheimer (Governor's announcement, Bisnow). CONFIRM: "trading infrastructure" is not in the press release, which says "state-of-the-art workplace infrastructure".
      "The $66 million investment by Oppenheimer and RXR will renovate and fit out around 220,000 sq ft across six full floors of the 36-storey tower, including trading infrastructure, a dedicated conference centre and expanded hospitality space for clients. Gensler is designing the space, with a phased move-in targeted to begin in the first quarter of 2028.",
      // Confirmed: about 270,000 sq ft at 85 Broad Street (attributed by Bisnow to a JLL spokesperson).
      "The firm is leaving around 270,000 sq ft at 85 Broad Street, taking less space and investing to make it work harder.",
      // CONFIRM: the 1.9% Midtown prime vacancy and 18.2% US office vacancy (CBRE, Q3 2026 per the graphic) were not found. CBRE's Midtown page (Nov 2026) gives overall availability of 12.5%,
      // and a Cushman & Wakefield figure of 26.7% is quoted for western Financial District. Check the CBRE source before relying on either number.
      "The timing reflects a tight market. CBRE puts prime office vacancy in Midtown at just 1.9%, against 18.2% for US offices overall.",
      "That leaves roughly 15 months from announcement to first move-in. In that time, trading floors with demanding technology and MEP requirements have to be designed, priced, built and commissioned in a tower where other tenants are already at work.",
    ],
    team: [
      ["Client", "Oppenheimer & Co. Inc."],
      ["Landlord", "RXR"],
      ["Design Architect", "Gensler"],
      // CONFIRM: JLL is confirmed as tenant advisor (it represented Oppenheimer); no source names JLL, or anyone, as project manager.
      ["Tenant Advisor & Project Management", "JLL"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "Projects like this rely on preconstruction, project management and MEP leadership who can deliver complex interiors to a fixed date.",
      "If that is you, or you are interested in opportunities in the space, don't hesitate to reach out to the team.",
    ],
    sources: [
      { name: "Oppenheimer: Oppenheimer Announces New Headquarters (November 2026)", url: "https://oppenheimer.com/news-media/2026/press-release/oppenheimer-announces-new-headquarters" },
      { name: "Governor Hochul: Oppenheimer Holdings Inc. to Establish New $66 Million Manhattan Headquarters (November 2026)", url: "https://governor.ny.gov/news/governor-hochul-announces-oppenheimer-holdings-inc-establish-new-66-million-manhattan" },
      { name: "Bisnow: RXR Signs Investment Bank To 220K SF Lease In FiDi", url: "https://www.bisnow.com/news/new-york/office/rxr-signs-investment-bank-to-220k-sf-in-fidi-office" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-20 */
  {
    slug: "market-insight-miami-dade-170-million-record-home",
    title: "Market Insight: Miami-Dade's $170 Million Record Home",
    date: "2026-11-20",
    market: "Miami",
    type: "Market Insight",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7529579416318873601",
    imageCredit: "Renderings: Ferris Rafauli Design.",
    carousel: {
      label: "Slides from the LinkedIn post: Market Insight on the $170 million sale of 7 Indian Creek Island Road, a Miami-Dade record, before the home was finished",
      images: [
        "market-insight-miami-record-home-1.jpg",
        "market-insight-miami-record-home-2.jpg",
        "market-insight-miami-record-home-3.jpg",
        "market-insight-miami-record-home-4.jpg",
        "market-insight-miami-record-home-5.jpg",
      ],
      alts: [
        "Slide 1 of 5, Market Insight: Miami's record home wasn't finished. $170M paid for 7 Indian Creek Island Road while still under construction. A Miami-Dade record. A rendering of a limestone estate with a pool terrace and dock on the bay.",
        "Slide 2 of 5, The site. $30M paid for the two-acre plot in 2020, with 200 feet of Biscayne Bay frontage. An aerial rendering of the pool terraces, lawn and dock facing the water.",
        "Slide 3 of 5, The build. 28,000 square feet, clad in limestone, with a 135-foot dock and a 38-foot skylight over the stair. A rendering of a spiral staircase in a panelled hall.",
        "Slide 4 of 5, The logistics. One bridge in. One way out. Every delivery, crane and trade passes one guarded bridge. Permits run through the village, Miami-Dade and the state. A rendering of the gated entrance framed by palms.",
        "Slide 5 of 5, The previous record. $120M paid for a 2.5-acre Star Island estate in 2025, reportedly bought as a teardown. At this level, buyers pay for the land and build the house. Who runs those builds?",
      ],
    },
    summary:
      "An estate still under construction at 7 Indian Creek Island Road sold for $170 million in March 2026, a new Miami-Dade record, passing the previous record of $120 million.",
    stats: [
      { value: "$170M", label: "paid for 7 Indian Creek Island Road in March 2026 while still under construction, a Miami-Dade record.", source: "Coldwell Banker listing record for 7 Indian Creek Island Road" },
      { value: "$120M", label: "the previous Miami-Dade record, paid for 26 Star Island Drive in 2025.", source: "The Real Deal" },
    ],
    facts: [
      ["Property", "7 Indian Creek Island Road, Indian Creek Village"],
      ["Sale Price", "$170 Million, March 2026"],
      ["Previous Record", "$120 Million, 26 Star Island Drive, 2025"],
    ],
    intro: [
      "The most expensive home ever sold in Miami-Dade County changed hands before construction was complete.",
      "In March 2026, an estate still under construction at 7 Indian Creek Island Road sold for $170 million, setting a new county record.",
      // The Coldwell Banker listing page confirms: sold $170,000,000 on 2 March 2026 (listed $200,000,000 in November 2025), "Under Construction", 27,889 sq ft living area, 200 ft of waterfront, a limestone facade,
      // a 38-foot skylight over the staircase and a private dock. The buyer is deliberately not named here or in the sources.
      // CONFIRM: the 135 ft dock length is on the graphic only (the page gives no length). The lot is 80,000 sq ft (about 1.84 acres) on the listing; the graphic says two-acre.
      // The sellers buying the site in 2020 for $30 million is reported (month not confirmed). Only one source names Ferris Rafauli as the designer.
      "The sellers bought the site in November 2020 for $30 million and spent the following years building a limestone-clad estate designed by Ferris Rafauli. The nearly 28,000 sq ft residence has 200 feet of Biscayne Bay frontage, a private dock and a 38 ft skylight above its grand staircase.",
      // The $120 million 26 Star Island Drive sale, the 2.5-acre lot and the reported teardown are sourced (The Real Deal, Miami New Times).
      "The sale passed the previous Miami-Dade record of $120 million, set by 26 Star Island Drive in 2025. That 2.5-acre estate was reportedly bought as a teardown.",
      "At the top of the South Florida market, projects like this demand more than exceptional design and substantial capital. They need a construction team that can coordinate complex logistics, manage demanding clients and deliver an exceptional level of finish.",
      // CONFIRM: the single guarded entrance (one bridge) and the village, Miami-Dade and state permitting route are from the post; no source was found for either.
      "On Indian Creek, where access is controlled through a single guarded entrance, even moving trades, materials and equipment adds another layer of coordination. Permits run through the village, Miami-Dade and the state.",
    ],
    team: [
      ["Architectural Design", "Ferris Rafauli Design"],
      ["Listing Agency", "Coldwell Banker Realty"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "For the project managers and superintendents involved, delivering a residence of this scale takes a particularly specialised skill set.",
      // CONFIRM: the post asks readers to answer in the comments; adapted here for the website.
      "If you build custom homes in South Florida, what is the hardest part of delivering a project at this level? We would like to hear from you.",
    ],
    sources: [
      // CONFIRM: the "Miami-Dade record" for the $170 million sale is reported by several outlets, all of which name the buyer in the headline or address, so none is linked here. The listing page above does not state the record.
      { name: "Coldwell Banker Realty: 7 Indian Creek Island Road, listing and sales history", url: "https://www.coldwellbankerhomes.com/fl/indian-creek-village/7-indian-creek-island-rd/pid_68409299" },
      { name: "The Real Deal: Vlad Doronin sells waterfront Star Island estate for $120M (March 2025)", url: "https://therealdeal.com/miami/2025/03/07/vlad-doronin-sells-waterfront-star-island-estate-for-120m" },
      { name: "Miami New Times: Miami Beach $120M mansion sale sets record in Miami-Dade", url: "https://www.miaminewtimes.com/news/miami-beach-120m-mansion-sale-sets-record-in-miami-dade-22657096" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-19 */
  {
    slug: "industry-insight-every-fit-out-has-a-price",
    title: "Industry Insight: Every Week of Fit-Out Has a Price",
    date: "2026-11-19",
    market: "New York",
    type: "Industry Insight",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7529189732426326016",
    // Photo credits are printed on slides 1 and 5; repeated here so the licence attribution is also in the page text.
    imageCredit:
      "Image credits: slide 1, Saks Fifth Avenue, photo by Ajay Suresh / Wikimedia Commons, CC BY 2.0 (modified). Slide 5, Apple Fifth Avenue, photo by Ed Uthman, MD / Wikimedia Commons, CC BY-SA 2.5 (modified).",
    carousel: {
      label: "Slides from the LinkedIn post: Industry Insight on the cost of a week of fit-out on Upper Fifth Avenue, the world's most expensive retail street",
      images: [
        "industry-insight-every-fit-out-has-a-price-1.jpg",
        "industry-insight-every-fit-out-has-a-price-2.jpg",
        "industry-insight-every-fit-out-has-a-price-3.jpg",
        "industry-insight-every-fit-out-has-a-price-4.jpg",
        "industry-insight-every-fit-out-has-a-price-5.jpg",
      ],
      alts: [
        "Slide 1 of 5, Industry Insight: every week of fit-out has a price. The world's most expensive retail street, and what it means for the people who build there. The corner of Saks Fifth Avenue with its row of flags.",
        "Slide 2 of 5, Upper Fifth Avenue, 49th to 60th Street: $2,700 per sq ft a year, up 35% in twelve months. Ranking: Upper Fifth Avenue, New York, $2,700; New Bond Street, London, $2,230; Via Montenapoleone, Milan, $2,160. Source: Cushman & Wakefield, Main Streets Across the World 2026.",
        "Slide 3 of 5, What a week costs. $685K for 13,200 sq ft, Coach at Olympic Tower. $797K for 15,345 sq ft, Urban Outfitters at 575 Fifth. $1.19M for 23,000 sq ft, David Yurman at 685 Fifth. Illustrative: $2,700 average times store size divided by 52. Actual lease terms are not public.",
        "Slide 4 of 5, How the best teams protect the programme. 01 Long-lead items locked in precon: stone, millwork and specialist glazing are secured before site. 02 Landlord rules planned from day one: deliveries, noise and working hours shape the schedule. 03 Approvals built into the programme: mock-ups and brand sign-off get their own dates.",
        "Slide 5 of 5, What's the hardest part of a flagship on Fifth? Tell us in the comments. The Apple Fifth Avenue glass cube.",
      ],
    },
    summary:
      "Upper Fifth Avenue is again the world's most expensive retail street at $2,700 per sq ft a year, up 35%. At that cost, the schedule becomes the most valuable part of a fit-out.",
    stats: [
      { value: "$2,700", label: "per sq ft a year on Upper Fifth Avenue, up 35% in twelve months.", source: "Cushman & Wakefield, Main Streets Across the World 2026" },
      { value: "$685K", label: "an illustrative week of rent on 13,200 sq ft, the size of Coach's new space at Olympic Tower.", source: "Paterson calculation: $2,700 average x store size / 52. Actual lease terms are not public." },
      { value: "$1.19M", label: "an illustrative week of rent on 23,000 sq ft, the size of David Yurman's new flagship at 685 Fifth.", source: "Paterson calculation: $2,700 average x store size / 52. Actual lease terms are not public." },
    ],
    intro: [
      // CONFIRM: the $2,700 (up 35%), New Bond Street $2,230 and Via Montenapoleone $2,160 are verified in Cushman & Wakefield's 17 Nov 2026 release. The release does not define "Upper Fifth Avenue" as 49th to 60th Street; the graphic does.
      "Upper Fifth Avenue is once again the most expensive retail street in the world. Cushman & Wakefield's Main Streets Across the World 2026 report puts average rents at $2,700 per sq ft a year, up 35% in twelve months. London's New Bond Street is second at $2,230.",
      // CONFIRM: the Coach (13,200 sq ft, 645 Fifth Avenue/Olympic Tower) and David Yurman (23,000 sq ft, 685 Fifth Avenue) leases are sourced (Commercial Observer, May and June 2026). The weekly figures are arithmetic on the average, not lease rents; lease terms are not public.
      // NOTE: slide 3 also shows Urban Outfitters at 575 Fifth (15,345 sq ft, about $797K a week). 575 Fifth is at 47th Street, below the 49th to 60th Street stretch the $2,700 average covers, and Commercial Observer reported an asking rent of about $3 million a year for it. Left out of this text; it remains in the slide.
      "Apply that average to some of this year's Fifth Avenue leases and the numbers get serious. A 13,200 sq ft store, the size of Coach's new space at Olympic Tower, works out at about $685,000 a week. At 23,000 sq ft, the size of David Yurman's new flagship, it is close to $1.2 million. These are illustrations: the $2,700 average multiplied by store size and divided by 52. Actual lease terms are not public.",
      "At that cost, the schedule becomes the most valuable part of a fit-out. The best teams protect it in three ways.",
      "Long-lead items such as stone, custom millwork and specialist glazing are secured in preconstruction, not chased on site.",
      "Landlord rules on deliveries, noise and working hours shape the programme from day one.",
      "Mock-ups and brand approvals get their own dates, not a slot at the end.",
    ],
    hiringView: [
      "The project managers and superintendents who do this well plan for it before the first wall comes down.",
      // CONFIRM: the post asks readers to answer in the comments; adapted here for the website.
      "What is the hardest part of delivering a flagship on a street like this? We would like to hear from you.",
    ],
    sources: [
      { name: "Cushman & Wakefield: Fifth Avenue reclaims title of world's most expensive retail street (November 2026)", url: "https://www.cushmanwakefield.com/en/news/2026/11/fifth-avenue-reclaims-most-expensive-retail-street-ranking" },
      { name: "Commercial Observer: Coach lease at 645 Fifth Avenue (May 2026)", url: "https://commercialobserver.com/2026/05/coach-lease-oxford-645-fifth-avenue/" },
      { name: "Commercial Observer: David Yurman lease at 685 Fifth Avenue (June 2026)", url: "https://commercialobserver.com/2026/06/david-yurman-lease-685-fifth-avenue-retail-condo/" },
      { name: "Commercial Observer: Urban Outfitters lease at 575 Fifth Avenue (April 2026)", url: "https://commercialobserver.com/2026/04/urban-outfitters-lease-575-fifth-avenue/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-18 */
  {
    slug: "behind-the-build-faena-residences-miami",
    title: "Behind the Build: Faena Residences Miami",
    date: "2026-11-18",
    market: "Miami",
    type: "Behind The Build",
    image: "behind-the-build-faena-residences-miami.jpg",
    imageAlt: "Behind the Build graphic: Faena Residences Miami, 24 SW 4th Street, Miami River. Twin 68-storey towers joined by an elevated bridge, with the FAENA sign on the right-hand tower",
    imageCredit: "Rendering: Binyan Studios",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7528824151323590657",
    summary:
      "Twin 68-storey towers on the Miami River, backed by an $817 million construction loan reported as the largest in Florida's history, are due to complete in early 2030.",
    facts: [
      ["Development", "Faena Residences Miami"],
      ["Construction Financing", "$817 Million"],
      ["Location", "24 SW 4th Street, Miami River, Downtown Miami"],
    ],
    intro: [
      // CONFIRM: the post says ground has officially broken. Neither Bisnow (29 Oct 2026) nor Commercial Observer (28 Oct 2026) states a groundbreaking; Bisnow notes only that a 2023 Bank OZK loan started the first phase,
      // and one listing site says construction has not begun. About 800 feet is also not stated in the sources found; the 68-storey count and the Brickell City Centre location are from the post.
      "Ground has officially broken on Faena Residences Miami, a pair of 68-storey towers rising approximately 800 feet along the Miami River, directly opposite Brickell City Centre.",
      // CONFIRM: the $817 million loan from Tyko Capital arranged by Walker & Dunlop and more than $500 million in sales are sourced (Bisnow, Commercial Observer), as is the $30 million penthouse purchase.
      // Commercial Observer and Bisnow call it Florida's largest construction loan of any kind; the post says largest condominium construction financing.
      "The project is backed by an $817 million construction loan from Tyko Capital, arranged by Walker & Dunlop and reported as the largest condominium construction financing in Florida's history. More than $500 million in sales have been recorded, including a $30 million duplex penthouse.",
      // CONFIRM: 434 residences (217 per tower), Rafael Viñoly Architects and completion in 2030 (early 2030 per Bisnow) are sourced. The elevated bridge on floors 61 to 64 is sourced; the 45,000 sq ft figure for Faena Rose
      // appears in one source only. "Among the final major projects designed by the late Rafael Viñoly" is from the post.
      "The towers will deliver 434 residences, linked by an elevated bridge spanning floors 61 to 64 that houses Faena Rose, a 45,000 square foot private cultural and social club complete with an infinity pool overlooking the river. The development is among the final major projects designed by the late Rafael Viñoly. Completion is anticipated in early 2030.",
    ],
    team: [
      ["Developers", "Fortune International Group, KAR Properties, Faena"],
      ["Architect", "Rafael Viñoly Architects"],
      // CONFIRM: the general contractor, interior designers and landscape architect are from the post; none was named in the sources found.
      ["General Contractor", "Coastal Construction Company"],
      ["Lender", "Tyko Capital"],
      ["Financing Advisor", "Walker & Dunlop"],
      ["Interior Design", "Faena, Bryan O'Sullivan Studio"],
      ["Landscape Architect", "Sasaki"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "Building two identical towers joined more than 60 storeys up, on a riverfront site, takes structural, logistics and site leadership of the highest order, and the work is only just beginning.",
      "If you build at this level and are thinking about your next project, get in touch.",
    ],
    sources: [
      { name: "Bisnow: Tyko Capital Sets New Record For Florida's Largest Construction Loan (October 2026)", url: "https://www.bisnow.com/news/national/capital-markets/tyko-capital-817m-construction-loan-faena-condos" },
      { name: "Commercial Observer: Fortune Lands Record $817M From Tyko Capital to Build Miami Faena Condo Towers (October 2026)", url: "https://commercialobserver.com/?p=584542" },
      { name: "Galerie: Alan Faena Charts a Daring New Vision on the Miami River", url: "https://galeriemagazine.com/faena-residences-miami-collaboratory/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-13 */
  {
    slug: "unpopular-view-the-talent-shortage-is-partly-self-inflicted",
    title: "Unpopular View: The Talent Shortage Is Partly Self-Inflicted",
    date: "2026-11-13",
    market: "US-wide",
    type: "Unpopular View",
    image: "unpopular-view-talent-shortage-partly-self-inflicted.jpg",
    imageAlt: "Unpopular View graphic: the talent shortage is partly self-inflicted. 74% of firms struggle to hire project managers, yet many have assistant project managers waiting to be promoted. Source: AGC and NCCER 2026 Workforce Survey",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7526995108819398657",
    summary:
      "75% of firms looking for superintendents and 74% looking for project managers say they struggle to hire, yet many have capable assistant PMs and project engineers waiting years for a promotion.",
    stats: [
      { value: "75%", label: "of firms with openings struggle to fill superintendent roles.", source: "AGC and NCCER, 2026 Workforce Survey" },
      { value: "74%", label: "of firms with openings struggle to fill project manager and supervisor roles.", source: "AGC and NCCER, 2026 Workforce Survey" },
    ],
    intro: [
      // CONFIRM: the 75% (superintendents) and 74% (project managers/supervisors) figures are verified in the survey's national results chart ("% of firms with openings that report difficulty in filling salaried positions").
      "Our view, and an unpopular one: construction's “talent shortage” is partly self-inflicted. 75% of firms looking for superintendents say they are struggling to hire one. For project managers and supervisors it is 74% (AGC and NCCER 2026 Workforce Survey).",
      // CONFIRM: the rest of this entry is Paterson's own observation from its work, as in the post; it is not drawn from a published source.
      "Yet many of the same firms have capable assistant project managers and project engineers who have waited years for a promotion that never quite arrives. They are told they need “one more project” first.",
      // The post ran these sentences together ("reason.The talent"); a space was added.
      "So the firm goes to market for a PM. It pays more than it would have cost to promote from within, and the person it hires was often stuck at a competitor for the same reason. The talent exists. Much of it is waiting for someone to give it a project.",
    ],
    hiringView: [
      "Is your firm promoting its own people quickly enough? Or is hiring from outside simply easier?",
      "We would like to hear how you are handling it.",
    ],
    sources: [
      { name: "AGC and NCCER: 2026 Workforce Survey, National Results", url: "https://www.agc.org/sites/default/files/users/user21902/2026%20AGC%20WFS%20NCCER%20(3).pdf" },
      { name: "AGC: Construction workforce shortages remain acute despite soft market conditions as data centers strain labor supply (September 3, 2026)", url: "https://www.agc.org/news/2026/09/03/construction-workforce-shortages-remain-acute-despite-soft-market-conditions-data-centers-strain" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-10 */
  {
    slug: "teardown-why-senior-construction-job-ads-get-ignored",
    title: "Teardown: Why Senior Construction Job Ads Get Ignored",
    date: "2026-11-10",
    market: "US-wide",
    type: "Teardown",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7525963206339682305",
    carousel: {
      label: "Slides from the LinkedIn post: Teardown, why senior construction job ads get ignored, four common mistakes and what to write instead",
      images: [
        "teardown-why-job-ads-get-ignored-1.jpg",
        "teardown-why-job-ads-get-ignored-2.jpg",
        "teardown-why-job-ads-get-ignored-3.jpg",
        "teardown-why-job-ads-get-ignored-4.jpg",
        "teardown-why-job-ads-get-ignored-5.jpg",
        "teardown-why-job-ads-get-ignored-6.jpg",
      ],
      alts: [
        "Slide 1 of 6, Teardown: why senior construction job ads get ignored. Four common mistakes, and what to write instead.",
        "Slide 2 of 6, Mistake 01: leading with the title. Instead of “Project Executive. Exciting opportunity.” try “Project Executive. Ground-up residential tower, Brooklyn.” Titles mean different things at every firm. The project tells people what the job is.",
        "Slide 3 of 6, Mistake 02: hiding the pipeline. Instead of “Join a growing firm with a strong backlog.” try “Two projects in precon for 2027. This hire leads the first.” The first thing a strong candidate asks is whether you will still need them next year.",
        "Slide 4 of 6, Mistake 03: no salary range. Instead of “Competitive salary and benefits.” try “$[X]–$[Y] base, plus bonus.” A range up front means you are not wasting the candidate's time, or your own.",
        "Slide 5 of 6, Mistake 04: a scope that could be any job. Instead of “Oversee projects from start to finish.” try “Run a 12-person site team, reporting to the VP of Construction.” Experienced people want to know who they lead, who they report to and what they own.",
        "Slide 6 of 6, What makes you scroll past a job ad? Tell us in the comments. We will share the best answers.",
      ],
    },
    summary:
      "Most senior construction job ads are a title, a list of duties and “competitive salary”. Four common mistakes, and what to write instead.",
    intro: [
      // CONFIRM: this is Paterson's own advice, as in the post, so there are no sources to cite. The example wording in each "try" line is from the graphics.
      "Most senior construction job ads are written the same way: a title, a list of duties and “competitive salary”. Then firms wonder why the people they want never apply. Here are four mistakes we see again and again, and what to write instead.",
      "1. Leading with the title instead of the project. Instead of “Project Executive. Exciting opportunity.”, try “Project Executive. Ground-up residential tower, Brooklyn.” Titles mean different things at every firm. The project tells people what the job is.",
      "2. Hiding the pipeline. Instead of “Join a growing firm with a strong backlog.”, try “Two projects in precon for 2027. This hire leads the first.” The first thing a strong candidate asks is whether you will still need them next year.",
      "3. No salary range. Instead of “Competitive salary and benefits.”, try “$[X]–$[Y] base, plus bonus.” A range up front means you are not wasting the candidate's time, or your own.",
      "4. A scope that could describe any job. Instead of “Oversee projects from start to finish.”, try “Run a 12-person site team, reporting to the VP of Construction.” Experienced people want to know who they lead, who they report to and what they own.",
    ],
    hiringView: [
      "None of these fixes cost anything. They just require saying what the job actually is.",
      // CONFIRM: the post asks readers to answer in the comments; adapted here for the website.
      "What makes you scroll past a job ad, or stop and read it? We would like to hear from you.",
    ],
    sources: [],
  },

  /* ---------------------------------------------------------- 2026-11-09 */
  {
    slug: "hiring-insight-pipeline-is-the-first-question",
    title: "Hiring Insight: Pipeline Is the First Question",
    date: "2026-11-09",
    market: "US-wide",
    type: "Hiring Insight",
    image: "hiring-insight-pipeline-is-the-first-question.jpg",
    imageAlt: "Hiring Insight graphic: even Assistant PMs now ask about your pipeline before the title or the package",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7525648737919115264",
    summary:
      "Senior construction professionals have always asked about a firm's pipeline before a move. Paterson now hears it from Assistant Project Managers too: what is the backlog, and will this firm still need me in two years?",
    intro: [
      // CONFIRM: this is Paterson's own observation from its candidate conversations, as in the post. It is not drawn from a published survey, so there are no sources to cite.
      "Ask any senior construction professional what they want to know before a move, and pipeline will be near the top. It is the obvious question. Project Managers and Superintendents have seen what happens when a firm wins one big job and has nothing lined up behind it.",
      "What we did not expect is how early in a career that question now comes up. Assistant Project Managers are starting to ask it too: what is the backlog, and will this firm still need me in two years? For many, that now matters more than a title change or a bump in pay.",
    ],
    hiringView: [
      // The post read "the one your are hiring for now"; corrected to "you are".
      "For firms hiring at any level, the clearest pitch is often the work ahead. Show the candidates the next three projects, not just the one you are hiring for now.",
      "If you are hiring, have you noticed the same shift?",
    ],
    sources: [],
  },

  /* ---------------------------------------------------------- 2026-11-06 */
  {
    slug: "spotlight-tishman-aecom-tishman",
    title: "Spotlight: Tishman, Now AECOM Tishman",
    date: "2026-11-06",
    market: "New York",
    type: "Spotlight",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7524480022427004929",
    // CONFIRM: credits are from the post and are matched to the slides in the order the post lists them. CC BY-SA images are shown with their credit; check the licence wording is acceptable.
    imageCredit:
      "Image credits, in slide order: 1. Gaiusahala / Wikimedia Commons, CC BY-SA 4.0 (modified). 2. Detroit Publishing Co. / Library of Congress (public domain). 3. Madison Square Garden, 1968 / Wikimedia Commons (public domain). 4. Joe Ravi / Wikimedia Commons, CC BY-SA 3.0 (modified). 5. Olga1969 / Wikimedia Commons, CC BY-SA 4.0 (modified).",
    carousel: {
      label: "Slides from the LinkedIn post: Spotlight on Tishman, from Lower Manhattan tenements to the World Trade Center, now AECOM Tishman",
      images: [
        "spotlight-tishman-1.jpg",
        "spotlight-tishman-2.jpg",
        "spotlight-tishman-3.jpg",
        "spotlight-tishman-4.jpg",
        "spotlight-tishman-5.jpg",
      ],
      alts: [
        "Slide 1 of 5, Spotlight: Tishman, 1898 to today. From Lower Manhattan tenements to the World Trade Center, twice. A glass tower seen from street level between neighbouring buildings.",
        "Slide 2 of 5, A family business, 1898. Julius Tishman builds a six-storey tenement on the Lower East Side. Julius Tishman and Sons is born. A crowded Lower East Side street lined with tenements and market stalls.",
        "Slide 3 of 5, A new way to build, 1960s. While building Madison Square Garden, John L. Tishman develops and popularises construction management. The arena filled with spectators during a basketball game.",
        "Slide 4 of 5, Building America's skylines, 1960s to 1980s. The John Hancock Center in Chicago, the original World Trade Center, Detroit's Renaissance Center and Epcot. The John Hancock Center seen from below.",
        "Slide 5 of 5, AECOM Tishman, 2001 to today. Rebuilt 7 World Trade Center, then managed One, Three and Four and, in a joint venture, the Transportation Hub. Part of AECOM since 2010. One World Trade Center at dusk.",
      ],
    },
    summary:
      "Founded in 1898, Tishman developed and popularised construction management, built the original World Trade Center and returned to rebuild the site after 9/11. It is now part of AECOM.",
    facts: [
      ["Company", "Tishman"],
      ["Founded", "1898, New York"],
      ["Today", "AECOM Tishman"],
    ],
    intro: [
      // CONFIRM: 1898 and Julius Tishman are sourced (Wikipedia). The sources differ on the start: one says he bought the tenement he lived in and then more residential properties; "built a six-storey tenement" is from the post.
      // Tishman Realty & Construction going public in 1928 is sourced.
      "In 1898, Julius Tishman, a Polish immigrant, used the profits from his upstate department store to build a six-storey tenement on Manhattan's Lower East Side. By 1928, Tishman Realty & Construction had gone public.",
      // CONFIRM: that the firm worked on Madison Square Garden in the 1960s and 1970s is sourced (Wikipedia). John L. Tishman as the developer of construction management is from the post; no source that could be opened states it, though trade press calls him a construction management pioneer.
      "In the 1960s, while building Madison Square Garden, John L. Tishman developed and popularised construction management: one firm overseeing the planning, design and construction of a project to control time, cost and quality. It is now how much of the industry delivers its largest work.",
      // CONFIRM: the original World Trade Center, John Hancock Center, Epcot and Renaissance Center are sourced (Wikipedia). "Three of the world's earliest 100-storey towers" is from the post.
      "Tishman went on to build the original World Trade Center and the John Hancock Center in Chicago, three of the world's earliest 100-storey towers, along with Epcot and Detroit's Renaissance Center.",
      // CONFIRM: rebuilding 7 World Trade Center (2002-2006) and construction management of One World Trade Center and the Transportation Hub are sourced; Three and Four World Trade Center are listed as Tishman projects.
      // The Turner joint venture on the Transportation Hub is from the post; no source was found for it.
      "After 9/11, it returned to the same site. It rebuilt 7 World Trade Center, the first tower to rise after the attacks, then served as construction manager for One, Three and Four World Trade Center and, in a joint venture with Turner, the Transportation Hub.",
      // AECOM acquired Tishman Construction in 2010 for $245 million: confirmed by AECOM's SEC filing (closed 14 July 2010).
      "AECOM acquired Tishman Construction in 2010 for $245 million. More than 125 years on, the name is still on some of New York's most complex jobs.",
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "Few firms have shaped the skyline of New York as much as AECOM Tishman.",
    ],
    sources: [
      { name: "Wikipedia: Tishman (company)", url: "https://en.wikipedia.org/wiki/Tishman_(company)" },
      { name: "AECOM: Form 8-K on the acquisition of Tishman Construction (2010)", url: "https://www.sec.gov/Archives/edgar/data/0000868857/000110465910038046/a10-14052_18k.htm" },
      { name: "Engineering News-Record: AECOM acquires Tishman Construction", url: "https://enr.com/blogs/23-ny-construction-central/post/15499-aecom-acquires-tishman-construction" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-04 */
  {
    slug: "behind-the-build-the-flatiron-building-175-fifth-avenue",
    title: "Behind the Build: The Flatiron Building, 175 Fifth Avenue",
    date: "2026-11-04",
    market: "New York",
    type: "Behind The Build",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7523746281307947008",
    carousel: {
      label: "Slides from the LinkedIn post: Behind the Build, the Flatiron Building at 175 Fifth Avenue, Manhattan, converted from landmark offices to 36 private residences",
      images: [
        "behind-the-build-the-flatiron-building-1.jpg",
        "behind-the-build-the-flatiron-building-2.jpg",
        "behind-the-build-the-flatiron-building-3.jpg",
        "behind-the-build-the-flatiron-building-4.jpg",
        "behind-the-build-the-flatiron-building-5.jpg",
      ],
      alts: [
        "Slide 1 of 5, Behind the Build: The Flatiron Building. From landmark offices to 36 private residences. 175 Fifth Avenue, Manhattan. The wedge-shaped tower at dusk with One World Trade Center behind.",
        "Slide 2 of 5, 124 years. A new chapter. Designed by Daniel Burnham. Completed in 1902. Opened to residents for the first time in 2026. Nearly seven years under scaffolding. The facade in scaffolding and netting.",
        "Slide 3 of 5, Preserving the original. More than 1,000 windows replaced, thousands of terracotta pieces restored or recast, and a 6-foot cornice restored. Exterior work carried out in coordination with the Landmarks Preservation Commission.",
        "Slide 4 of 5, 82% in contract. 18 of 22 publicly listed homes, as of August 2026. 36 residences, an approximate listing range of $11 million to $58.5 million, and great rooms of more than 70 feet. An open-plan great room and kitchen.",
        "Slide 5 of 5, The people who know how to do this are worth knowing. Developers: Brodsky Organization and Sorgente Group. Construction Manager: AECOM Tishman. Executive Architect: SLCE Architects. Interior Design: Studio Sofield. Preservation Consultant: Beyer Blinder Belle. Lighting Design: L'Observatoire International.",
      ],
    },
    summary:
      "The Flatiron Building at 175 Fifth Avenue has opened to residents for the first time in its 124-year history, converted from landmark offices into 36 condominiums.",
    facts: [
      ["Development", "The Flatiron Building"],
      // CONFIRM: the post says 36 residences across 22 storeys. 36 residences is confirmed by Rob Report (August 2026), but earlier coverage gave 38 (offering plan), 40 and 60. Storeys differ by source: Wikipedia gives 22, Newsweek 24.
      ["Scale", "36 residences across 22 storeys"],
      ["Location", "175 Fifth Avenue, Flatiron District, Manhattan"],
    ],
    intro: [
      // CONFIRM: designer, 1902, landmark designation in 1966 and Macmillan leaving in 2019 are sourced (Wikipedia). The Fuller Company headquarters is sourced; "nearly 60 years" for Macmillan is from the post.
      "Designed by Daniel Burnham and completed in 1902, the Flatiron was built as the headquarters of the George A. Fuller Company, a pioneering American general contractor. It is one of New York's oldest surviving skyscrapers and was designated a city landmark in 1966. For more than a century it was an office building, most famously home to Macmillan Publishers for nearly 60 years until 2019.",
      // CONFIRM: "nearly seven years under scaffolding" is from the post; New York YIMBY says seven years and Time Out nearly six. "Opened to residents" is from the post and trade coverage ("first residents"); closings continue.
      "After nearly seven years under scaffolding, the building has opened to residents for the first time in its 124 year history, converted from offices into 36 condominiums.",
      // CONFIRM: more than 1,000 windows, thousands of terracotta pieces, the six-foot cornice and the Landmarks Preservation Commission are sourced (Newsweek, Milrose).
      "The exterior work alone was a major project: more than 1,000 windows replaced, thousands of terracotta pieces restored or recast, and the six foot cornice restored, all carried out in coordination with the Landmarks Preservation Commission.",
      // CONFIRM: Studio Sofield and the $11 million starting price are sourced; the $58.5 million top price is from Rob Report (a five-bedroom penthouse). The one-north-one-south layout and the 70-foot great rooms are from the post.
      // 18 of 22 publicly listed homes under contract by August is from the post; no source was found for the 22-home listed count or the 18 figure (earlier reports gave three, then nearly a dozen, in contract).
      "Inside, Studio Sofield turned a gutted, wedge shaped office building into homes with one apartment facing north and one facing south on most floors, and great rooms of more than 70 feet. Homes were listed from about $11 million to $58.5 million, and by August, 18 of the 22 publicly listed homes were under contract.",
    ],
    team: [
      ["Developers", "The Brodsky Organization, Sorgente Group"],
      // CONFIRM: the construction manager, executive architect, preservation consultant and lighting designer are from the post; trade coverage names AECOM Tishman, SLCE, Beyer Blinder Belle and L'Observatoire International, but the pages opened did not state them.
      ["Construction Manager", "AECOM Tishman"],
      ["Executive Architect", "SLCE Architects"],
      ["Interior Design", "Studio Sofield"],
      ["Preservation Consultant", "Beyer Blinder Belle"],
      ["Lighting Design", "L'Observatoire International"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "Converting a landmark means every new duct, riser and elevator has to fit inside a building that cannot visibly change. The people who know how to do that are worth knowing.",
      "If you were part of this project, we would like to hear how it was done.",
    ],
    sources: [
      { name: "Rob Report: Flatiron Building Residences (August 2026)", url: "https://robbreport.com.sg/flatiron-building-residences/" },
      { name: "Newsweek: NYC Flatiron Building Transformation Into Private Residences", url: "https://newsweek.com/nyc-flatiron-building-transformation-private-residences-landmark-11089859" },
      { name: "Construction Owners: Flatiron Building Becomes Luxury Residences (November 2025)", url: "https://www.constructionowners.com/news/flatiron-building-becomes-luxury-residences" },
      { name: "Milrose Consultants: Flatiron Building", url: "https://www.milrose.com/project/flatiron-building/" },
      { name: "6sqft: Flatiron Building will be illuminated at night for the first time as part of condo conversion", url: "https://www.6sqft.com/flatiron-building-will-be-illuminated-at-night-for-the-first-time-as-part-of-condo-conversion/" },
      { name: "Wikipedia: Flatiron Building", url: "https://en.wikipedia.org/wiki/Flatiron_Building" },
    ],
  },

  /* ---------------------------------------------------------- 2026-11-03 */
  {
    slug: "behind-the-build-343-madison-avenue",
    title: "Behind the Build: 343 Madison Avenue, Midtown East",
    date: "2026-11-03",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-343-madison-avenue.jpg",
    imageAlt: "Behind the Build graphic: 343 Madison Avenue, Midtown East, New York. The tower's glass podium floors lit at dusk beside the Chrysler Building",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7523368669108682752",
    summary:
      "BXP's 46-storey office tower at 343 Madison Avenue, steps from Grand Central, has reached podium level, with completion targeted for 2029.",
    facts: [
      ["Development", "343 Madison Avenue"],
      // CONFIRM: the post labels this "Value: $2 Billion". Sources (BXP, trade press) give it as the estimated cost of the development, so it is labelled that way here.
      ["Estimated Development Cost", "$2 Billion"],
      ["Location", "343 Madison Avenue, Midtown East, New York"],
    ],
    intro: [
      // CONFIRM: podium level is from the post and CRE Daily (citing the New York Post); no dated construction update was found. 844 feet is from New York YIMBY (Dec 2025);
      // Banker Steel's project page says 900 feet, so the height differs by source. 46 storeys and about 930,000 sq ft are sourced.
      "Just steps from Grand Central, BXP's 46-storey office tower has reached the podium level. The 844-foot tower replaces the former MTA headquarters and will deliver about 930,000 square feet of office space, with direct access to Grand Central's Madison Concourse.",
      "Designed by KPF, it is all-electric, targets LEED Platinum and is due to complete in 2029.",
      // CONFIRM: the post says BXP went vertical after its equity partner "walked away". BXP's filings show vertical construction began in July 2025 and that BXP acquired its partner's 45% interest on 27 August 2025;
      // the 2023 partner was reported as Norges Bank Investment Management (Bisnow), but BXP's filing does not name the partner. Worded here as a buy-out, not a walk-away, so check before publishing.
      "BXP's original equity partner, Norway's sovereign wealth fund, held 45% of the project; BXP bought that stake out in August 2025. Since then, Starr and McDermott Will & Schulte have signed, taking the building to 56% preleased. A $1.2 billion construction loan led by Wells Fargo has closed, and AVRS Partners has bought a 10.6% stake.",
    ],
    team: [
      ["Developer", "Boston Properties (BXP)"],
      ["Equity Partner", "AVRS Partners"],
      ["Architect", "KPF"],
      ["Structural Engineer", "Thornton Tomasetti"],
      ["Construction Manager", "Turner Construction Company"],
      ["Structural Steel", "Banker Steel"],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      // CONFIRM: this closing was written to match the other entries; it is not in the LinkedIn post.
      "A tower of this scale, going up above Grand Central, takes years of work from the people who develop, design, manage and build it. Many of them are already thinking about what comes next.",
      "If that is you, or you would like to take part in a project like this, feel free to get in touch.",
    ],
    sources: [
      { name: "BXP: BXP Secures $1.2 Billion Construction Loan for 343 Madison Avenue (July 2026)", url: "https://investors.bxp.com/news-releases/news-release-details/bxp-secures-12-billion-construction-loan-343-madison-avenue" },
      { name: "Commercial Observer: BXP Sells Stake in 343 Madison Avenue Office Tower to AVRS Partners (October 2026)", url: "https://commercialobserver.com/2026/10/bxp-sells-stake-343-madison-avenue-office-avrs-partners/" },
      { name: "CRE Daily: BXP's $2B 343 Madison Avenue Tower Hits Podium Level", url: "https://www.credaily.com/briefs/bxps-2b-343-madison-avenue-tower-hits-podium-level/" },
      { name: "New York YIMBY: Excavation Underway for 844-Foot Skyscraper at 343 Madison Avenue (December 2025)", url: "https://newyorkyimby.com/2025/12/excavation-underway-for-844-foot-skyscraper-at-343-madison-avenue-in-midtown-east-manhattan.html" },
      { name: "KPF: Vertical Construction Commences on 343 Madison Avenue", url: "https://www.kpf.com/news/vertical-construction-commences-on-343-madison-avenue" },
      { name: "Turner: Turner Selected by BXP to Build Tower at 343 Madison Avenue", url: "https://www.hochtief.de/aktuelles-medien/pressemitteilungen/pressemitteilung/turner-selected-by-bxp-to-build-tower-at-343-madison-avenue" },
      { name: "Banker Steel: 343 Madison Avenue", url: "https://www.bankersteel.com/343-madison-ave/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-29 */
  {
    slug: "behind-the-build-waldorf-astoria-300-biscayne-boulevard",
    title: "Behind the Build: Waldorf Astoria, 300 Biscayne Boulevard",
    date: "2026-10-29",
    market: "Miami",
    type: "Behind The Build",
    image: "behind-the-build-waldorf-astoria-300-biscayne-boulevard.jpg",
    imageAlt: "Behind the Build graphic: Waldorf Astoria, Biscayne Boulevard, Miami. The tower's offset glass volumes rising above Biscayne Bay at sunrise",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7521574070149079042",
    summary:
      "Florida's first supertall, the 100-storey Waldorf Astoria Hotel & Residences, is approaching its final height at 300 Biscayne Boulevard, with completion targeted for 2028.",
    facts: [
      ["Development", "Waldorf Astoria Hotel & Residences"],
      // CONFIRM: the $1.2 billion estimated construction cost is from the post; no published source was found for it. The $668 million loan is sourced.
      ["Estimated Construction Cost", "$1.2 Billion"],
      ["Location", "300 Biscayne Boulevard, Downtown Miami"],
    ],
    intro: [
      // CONFIRM: the 870 feet passed and "more than 90% sold" are from the post. Sources found show the structure at level 85 (Aug 2026) and 72% to 87% sold in 2022; no recent sales total was found.
      // CONFIRM: Florida YIMBY (Aug 2026) says top-out this winter; the post says later this year. Completion Q2 2028 is sourced.
      "Florida's first supertall is approaching its final height. The tower has passed 870 feet and is expected to top out at 1,049 feet later this year, with completion targeted for 2028. More than 90% of the residences have sold.",
      // CONFIRM: 130,000 cubic yards of concrete and 23,000 tons of rebar are from the post; no source found. The 12,400 cubic yard foundation pour is sourced
      // (Florida YIMBY: a 31-hour continuous mat pour in June 2024). The tuned mass damper is sourced, but not its 1,000 ton weight.
      "Its nine offset glass volumes, extending outward in varying directions, have made it one of the most complex concrete structures in the city. The job required roughly 130,000 cubic yards of concrete and 23,000 tons of rebar. The foundations alone took 12,400 cubic yards of concrete in a single continuous pour. Near the top, a 1,000 ton tuned mass damper will counter the building's sway.",
      "Once complete, the 100-storey tower will hold 205 hotel rooms and 387 residences, making it the tallest residential building south of New York City. It is financed by a $668 million construction loan from Bank OZK and Related Fund Management.",
    ],
    team: [
      ["Developers", "Property Markets Group, Greybrook Realty Partners"],
      ["Partners", "Mohari Hospitality, S2 Development LLC, Hilton Hotels & Resorts"],
      ["Interior Design", "BAMO"],
      ["General Contractor", "John Moriarty & Associates of Florida, Inc"],
      ["Concrete Contractor", "Capform Inc."],
    ],
    hiringHeading: "For Those Who Build",
    hiringView: [
      "As the Waldorf Astoria nears its peak, it is easy to forget the people behind the build. The numerous individuals who spend months and years of their lives developing, designing, managing and building our skylines often find themselves wondering what's next.",
      "If this is you, or you would like to take part in a project like this, feel free to get in touch.",
    ],
    sources: [
      { name: "Florida YIMBY: Waldorf Astoria Hotel & Residences Miami Begins Ninth and Final Cube as Supertall Nears Topping Out (August 2026)", url: "https://floridayimby.com/?p=41764" },
      { name: "Florida YIMBY: Waldorf Astoria Hotel & Residences Miami Advances Into Sixth Cube as Construction Passes 60 Floors (February 2026)", url: "https://floridayimby.com/2026/02/waldorf-astoria-hotel-residences-miami-advances-into-sixth-cube-as-construction-passes-60-floors.html" },
      { name: "Commercial Observer: PMG Scores $668M Record Construction Loan for Waldorf Astoria Tower in Miami", url: "https://commercialobserver.com/2024/06/pmg-waldorf-astoria-hotel-residences-miami-bank-ozk/" },
      { name: "Bisnow: Waldorf Astoria Supertall Lands Florida's Largest Construction Loan Ever", url: "https://www.bisnow.com/news/south-florida/capital-markets/miamis-largest-loan-ever-to-fund-tallest-us-building-south-of-nyc-124705" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-27 */
  {
    slug: "the-2027-pipeline-four-projects-breaking-ground",
    title: "The 2027 Pipeline: Four Projects Breaking Ground",
    date: "2026-10-27",
    market: "New York & Miami",
    type: "The 2027 Pipeline",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7520872796395122688",
    carousel: {
      label: "Slides from the LinkedIn post: the 2027 pipeline, four projects breaking ground in New York and Miami",
      images: [
        "the-2027-pipeline-four-projects-breaking-ground-1.jpg",
        "the-2027-pipeline-four-projects-breaking-ground-2.jpg",
        "the-2027-pipeline-four-projects-breaking-ground-3.jpg",
        "the-2027-pipeline-four-projects-breaking-ground-4.jpg",
        "the-2027-pipeline-four-projects-breaking-ground-5.jpg",
        "the-2027-pipeline-four-projects-breaking-ground-6.jpg",
        "the-2027-pipeline-four-projects-breaking-ground-7.jpg",
      ],
      alts: [
        "Slide 1 of 7, The 2027 Pipeline: four projects breaking ground. Two in New York, two in Miami, and the teams they will need.",
        "Slide 2 of 7, New York: Penn Station. A full rebuild of the busiest rail hub in the Western Hemisphere, phased so the station stays open throughout. $7 to 8 billion, 600,000 daily passengers. Construction targeted to start by the end of 2027. Stakeholders: Amtrak, Halmar, Skanska. Rendering: Penn Transformation Partners and Amtrak.",
        "Slide 3 of 7, New York: 1527 York Avenue. A boutique luxury condominium replacing two walk-ups, financed with a $52.5 million construction loan from S3 Capital. 20 stories, 28 residences, York Avenue at East 81st Street, Upper East Side. Construction start early 2027. Stakeholders: Grand Cru Real Estate, Visabe, Oak CM. Rendering: Grand Cru Real Estate and Visabe.",
        "Slide 4 of 7, Miami: Delano Residences & Hotel. Downtown Miami's second supertall, rising next to the Waldorf Astoria. Delivery estimated for 2031. 90 stories, 985 feet, 421 residences, 400 Biscayne Boulevard. Construction start expected summer 2027. Stakeholders: PMG, Ennismore, CUBE3, Carlos Ott, Meyer Davis. Rendering: PMG.",
        "Slide 5 of 7, Miami: 619 Brickell by Nobu. Nobu's first residential project in Miami, designed by Foster + Partners. Closings expected from 2031. 75 stories, around 300 residences, 619 Brickell Avenue on Biscayne Bay. Construction start 2027. Stakeholders: 13th Floor Investments, Key International, Foster + Partners, Sieger-Suárez. Renderings: 13th Floor Investments and Key International.",
        "Slide 6 of 7, What they will need. Preconstruction: estimators and precon leads pricing work years before it starts. Project leadership: directors and senior PMs to run multi-year schedules. Site: superintendents for live-station logistics and supertall cores. Owner side: development managers and owner's reps holding the budget.",
        "Slide 7 of 7, Which 2027 start are you watching? Tell us what we've missed.",
      ],
    },
    summary:
      "Four projects across New York and Miami, Penn Station, 1527 York Avenue, Delano Residences & Hotel and 619 Brickell by Nobu, are scheduled to break ground or reach a major construction stage in 2027.",
    intro: [
      "Four projects across New York and Miami are scheduled to break ground or reach a major construction stage next year.",
      "In New York, the $7-8 billion Penn Station rebuild is targeted to start by the end of 2027, and a 20-story luxury condominium at 1527 York Avenue is slated to break ground early in the year.",
      // CONFIRM: the sources found do not give a summer 2027 groundbreaking for Delano (a broker page says 2027, no month) or a 2027 start for 619 Brickell.
      "In Miami, PMG plans to break ground on the 90-story Delano Residences & Hotel next summer, and the 75-story 619 Brickell by Nobu is set to start the same year.",
    ],
    projects: [
      {
        name: "Penn Station",
        location: "Seventh to Eighth Avenue, 31st to 33rd Streets, New York, NY",
        detail:
          "A full rebuild of the busiest rail hub in the Western Hemisphere, phased so the station stays open throughout. Scale: $7-8 billion, 600,000 daily passengers. Construction start: targeted by the end of 2027. Stakeholders: Amtrak, Halmar, Skanska.",
        sourceName: "6sqft: Amtrak reveals first renderings of the new Penn Station",
        sourceUrl: "https://www.6sqft.com/amtrak-reveals-first-renderings-of-the-new-penn-station/",
      },
      {
        name: "1527 York Avenue",
        location: "York Avenue at East 81st Street, Upper East Side, New York, NY",
        detail:
          "A boutique luxury condominium replacing two walk-ups, financed with a $52.5 million construction loan from S3 Capital. Scale: 20 stories, 28 residences. Construction start: early 2027. Stakeholders: Grand Cru Real Estate, Visabe, Oak CM (construction manager and general contractor).",
        sourceName: "Commercial Observer: S3 Capital lends $53M for Upper East Side condo tower",
        sourceUrl: "https://commercialobserver.com/2026/10/s3-capital-manhattan-upper-east-side-condos/",
      },
      {
        name: "Delano Residences & Hotel",
        location: "400 Biscayne Boulevard, Downtown Miami, FL",
        // CONFIRM: 90 stories, 421 residences, address and the design team are confirmed by the launch announcement; the 985 ft height, the
        // 2031 delivery and the summer 2027 start come from the post and were not confirmed in sources that could be read.
        detail:
          "Downtown Miami's second supertall, rising next to the Waldorf Astoria. Delivery is estimated for 2031. Scale: 90 stories, 985 feet, 421 residences. Construction start: expected summer 2027. Stakeholders: PMG, Ennismore, CUBE3, Carlos Ott, Meyer Davis.",
        sourceName: "Ennismore and PMG announce first-ever Delano branded residences",
        sourceUrl: "https://resident.com/press-releases/2026/02/28/ennismore-pmg-announce-first-ever-delano-branded-residences",
      },
      {
        name: "619 Brickell by Nobu",
        location: "619 Brickell Avenue, Brickell, Miami, FL",
        // CONFIRM: 75 stories, about 300 residences, the design team and the developers are confirmed; the 2027 start and closings from 2031
        // were not found in sources that could be read.
        detail:
          "Nobu's first residential project in Miami, designed by Foster + Partners. Closings are expected from 2031. Scale: 75 stories, around 300 residences. Construction start: 2027. Stakeholders: 13th Floor Investments, Key International, Foster + Partners, Sieger-Suárez.",
        sourceName: "The Real Deal: Nobu Residences Miami tower launches sales",
        sourceUrl: "https://therealdeal.com/miami/2026/06/04/nobu-residences-miami-tower-launches-sales/",
      },
    ],
    hiringHeading: "What They Will Need",
    hiringView: [
      "Each one will need preconstruction, project and site leadership in place well before the first pour. For many of those teams, the hiring starts now.",
      "Preconstruction: estimators and precon leads pricing work years before it starts. Project leadership: directors and senior PMs to run multi-year schedules. Site: superintendents for live-station logistics and supertall cores. Owner side: development managers and owner's reps holding the budget.",
      "Which 2027 start are you watching? Tell us what we've missed.",
    ],
    sources: [
      { name: "6sqft: Amtrak reveals first renderings of the new Penn Station", url: "https://www.6sqft.com/amtrak-reveals-first-renderings-of-the-new-penn-station/" },
      { name: "ABC7 New York: Transportation Secretary Duffy reveals Penn Station redesign plans and schedule", url: "https://abc7ny.com/post/transportation-secretary-sean-duffy-reveal-penn-station-redesign-renovation-plans-schedule/17661295/" },
      { name: "Commercial Observer: S3 Capital lends $53M for Upper East Side condo tower", url: "https://commercialobserver.com/2026/10/s3-capital-manhattan-upper-east-side-condos/" },
      { name: "Hoodline: Upper East Side walk-ups make way for 20-story, 28-unit York Avenue condo tower", url: "https://hoodline.com/2026/10/upper-east-side-walk-ups-make-way-for-20-story-28-unit-york-avenue-condo-tower/" },
      { name: "Ennismore and PMG announce first-ever Delano branded residences", url: "https://resident.com/press-releases/2026/02/28/ennismore-pmg-announce-first-ever-delano-branded-residences" },
      { name: "The Real Deal: PMG launches Delano-branded supertall in Miami", url: "https://therealdeal.com/miami/2026/02/19/pmg-launches-delano-branded-supertall-in-miami" },
      { name: "The Real Deal: Nobu Residences Miami tower launches sales", url: "https://therealdeal.com/miami/2026/06/04/nobu-residences-miami-tower-launches-sales/" },
      { name: "Florida YIMBY: New renderings reveal Nobu Residences at 619 Brickell", url: "https://floridayimby.com/2026/05/new-renderings-reveal-nobu-residences-at-619-brickell-in-miamis-brickell-district.html" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-26 */
  {
    slug: "behind-the-build-the-chrysler-building-405-lexington-avenue",
    title: "Behind the Build: The Chrysler Building, 405 Lexington Avenue",
    date: "2026-10-26",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-the-chrysler-building-405-lexington-avenue.jpg",
    imageAlt: "Behind the Build graphic: the Chrysler Building, 405 Lexington Avenue, its lit crown rising above the Midtown East skyline at dusk",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7520447922467971072",
    summary:
      "Tishman Speyer has signed a 150-year ground lease with The Cooper Union and, with lead investor PSP Investments, will put $235 million into restoring the 1930 Chrysler Building.",
    facts: [
      ["Development", "The Chrysler Building"],
      ["Value", "$235 Million"],
      ["Location", "405 Lexington Avenue, Midtown East, Manhattan"],
    ],
    intro: [
      "Tishman Speyer is back at the Chrysler Building. Chosen from a field of competitive proposals, it has signed a 150-year ground lease with The Cooper Union and, with lead investor PSP Investments, will put $235 million into restoring the 1930 tower, all equity.",
      // CONFIRM: sources support the ground rent rise ($7.8M in 2018 to a high of $32.5M, per Bisnow), the court removal of the last leaseholder
      // and the roughly $21M of unpaid rent, and the rodent complaints. The "2024" end date and "elevator outages" were not found.
      "The building has had a difficult decade. Ground rent quadrupled between 2018 and 2024, the last leaseholder was removed by the courts owing $21 million, and tenants complained of elevator outages and pests.",
      // CONFIRM: the announcement describes an indoor-outdoor amenity with a lounge and outdoor access on the 61st floor; it does not say "terraces".
      "The plan restores the façade and crown, replaces the building's core systems and prebuilds 75% of the vacant space as ready-to-occupy suites. The 61st floor, home to the eagle gargoyles, becomes a lounge with terraces.",
      // CONFIRM: "almost no new office space built around Grand Central in decades" is the post's own view; no source found.
      "With almost no new office space built around Grand Central in decades, the timing makes sense.",
    ],
    team: [
      ["Developer", "Tishman Speyer"],
      ["Lead Investor", "PSP Investments | Investissements PSP"],
      ["Landowner", "The Cooper Union for the Advancement of Science and Art"],
    ],
    hiringHeading: "What Comes Next",
    hiringView: [
      "The challenge is delivering it inside a landmark that cannot visibly change. No architect, contractor or construction timeline has been announced yet.",
      // CONFIRM: this closing line was added to match the other entries; it is not in the LinkedIn post.
      "If you have worked inside a protected tower and would like to hear when the team forms, we would welcome a confidential conversation.",
    ],
    sources: [
      { name: "PSP Investments: Tishman Speyer and The Cooper Union finalize ground lease agreement and revitalization plan for Chrysler Building", url: "https://www.investpsp.com/en/news/tishman-speyer-the-cooper-union-finalize-ground-lease-agreement-and-revitalization-plan-for-chrysler-building/" },
      { name: "Bisnow: Tishman Speyer retakes Chrysler Building, plans $235M renovation", url: "https://www.bisnow.com/news/new-york/office/tishman-speyer-chrysler-building-cooper-union-psp" },
      { name: "CRE Daily: Judge orders RFR to cede Chrysler Building to Cooper Union", url: "https://www.credaily.com/briefs/judge-orders-rfr-to-cede-chrysler-building-to-cooper-union" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-22 */
  {
    slug: "industry-insight-a-soft-market-a-tight-one-for-leaders",
    title: "Industry Insight: A Soft Market, a Tight One for Leaders",
    date: "2026-10-22",
    market: "US-wide",
    type: "Industry Insight",
    // CONFIRM: the graphic still reads "PHOTO: [CREDIT]" in the bottom-left. Replace the image file with a corrected graphic
    // (same file name) once the photo credit is filled in.
    image: "industry-insight-a-soft-market-a-tight-one-for-leaders.jpg",
    imageAlt: "Industry Insight graphic: a soft market, a tight one for leaders. Construction unemployment of 3.1% in August 2026, a record low, and 75% of firms seeking superintendents struggling to hire one, over the New York skyline",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7519019546540662784",
    summary:
      "More US contractors cut headcount than added it this year, yet 75% of firms seeking a superintendent struggle to hire one and construction unemployment is at a record low.",
    stats: [
      { value: "3.1%", label: "construction unemployment, August 2026, a record low.", source: "AGC analysis of Bureau of Labor Statistics data" },
      { value: "75%", label: "of firms seeking superintendents struggle to hire one.", source: "AGC and NCCER, 2026 Workforce Survey" },
      { value: "58%", label: "of firms reporting on data-center effects say competition for skilled workers has increased.", source: "AGC and NCCER, 2026 Workforce Survey" },
    ],
    intro: [
      // CONFIRM: "the first time since the pandemic" (in the original post) is not stated in AGC's survey, so it is left out here.
      "More US construction firms cut headcount than added it over the past year. In the 2026 Workforce Survey from the Associated General Contractors of America (AGC) and NCCER, 37% of respondents reduced headcount by at least 5%, against 34% that increased it by at least 5%.",
      "Yet the shortage of experienced people has not eased. 75% of firms looking for a superintendent say they are struggling to hire one, and for project managers and supervisors the figure is 74%. Construction unemployment fell to a record-low 3.1% in August, according to AGC's analysis of federal data.",
      "Skills: half of respondents say available candidates are not qualified, because they lack the skills, certificates or licenses the job needs.",
      // CONFIRM: the post said "in the markets where they cluster"; AGC's wording is "among firms reporting on those effects".
      "Data centers: among firms reporting on their effects, 58% say data-center projects have increased competition for skilled workers.",
      // CONFIRM: no published source for this one. It is stated as Paterson's view, as the graphic's "Our View" label suggests.
      "Retirement: in our view, senior leaders are leaving faster than they are being replaced.",
    ],
    hiringView: [
      "The market has softened. Demand for proven leaders has not.",
      "Are you finding senior hires harder than a year ago? What is driving it in your market? We would like to hear from you.",
    ],
    sources: [
      { name: "AGC: Construction workforce shortages remain acute despite soft market conditions as data centers strain labor supply (September 3, 2026)", url: "https://www.agc.org/news/2026/09/03/construction-workforce-shortages-remain-acute-despite-soft-market-conditions-data-centers-strain" },
      { name: "AGC and NCCER: 2026 Workforce Survey Analysis", url: "https://www.agc.org/sites/default/files/users/user21902/2026%20Workforce%20Survey%20Analysis%20(4).pdf" },
      { name: "AGC and NCCER: 2026 Workforce Survey, National Results", url: "https://www.agc.org/sites/default/files/users/user21902/2026%20AGC%20WFS%20NCCER%20(3).pdf" },
      { name: "AGC: Construction employment, earnings and unemployment, August 2026", url: "https://www.agc.org/sites/default/files/users/user21902/Employment-AHE%20table%20AUG%202026.pdf" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-21 */
  {
    slug: "behind-the-build-four-builds-at-the-top-of-the-market",
    title: "Behind the Build: Four Builds at the Top of the Market",
    date: "2026-10-21",
    market: "New York",
    type: "Behind The Build",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7518761446768418816",
    carousel: {
      label: "Slides from the LinkedIn post: four builds at the top of the market",
      images: [
        "behind-the-build-four-builds-at-the-top-of-the-market-1.jpg",
        "behind-the-build-four-builds-at-the-top-of-the-market-2.jpg",
        "behind-the-build-four-builds-at-the-top-of-the-market-3.jpg",
        "behind-the-build-four-builds-at-the-top-of-the-market-4.jpg",
        "behind-the-build-four-builds-at-the-top-of-the-market-5.jpg",
      ],
      alts: [
        "Slide 1 of 5, Four Builds at the Top of the Market: four New York homes, and the specialist builders behind them. A mirrored steel slide spirals through a penthouse living room. Photo: Shannon Dupre / DD-REPS.",
        "Slide 2 of 5, Sky House, 150 Nassau St, SilverLining: how do you fit an 80-foot slide inside an 1895 landmark? Slowly. The build of the 6,500 square foot, four-story penthouse took more than five years from planning to completion. Photo: Shannon Dupre / DD-REPS.",
        "Slide 3 of 5, Manhattan Townhouse, Taconic Builders: traditional joinery and modern steel glazing, in one room. Millwork, stone and steel-framed glass are separate trades with separate tolerances, sequenced together, with McBride Architects and Alecia Stevens Interiors. Photo: Bjorn Wallander / OTTO.",
        "Slide 4 of 5, Gramercy Park Townhouse, Sea-Dar Construction: on Gramercy Park, the street front is protected. It sits in a designated historic district, where exterior changes need Landmarks approval. Inside, original plaster and the carved mantel were kept alongside new work. Photo: Adrian Gaut / Architectural Digest.",
        "Slide 5 of 5, Park Avenue Penthouse, I-Grace: even brand-new penthouses get rebuilt. The two-story unit sat in a new Toll Brothers building, and I-Grace reworked it with Venetian plaster, smart HVAC and lacquer-and-leather joinery. Photo courtesy of I-Grace.",
      ],
    },
    summary:
      "Some of New York's most complex construction happens behind closed doors, inside private homes. Four examples, and the specialist builders who delivered them.",
    intro: [
      "Some of New York's most complex construction happens behind closed doors, inside private homes. Here are four examples, and the specialist builders who delivered them.",
      "Each presented a different kind of problem: a landmark shell, mixed trades in one room, a historic district and a new building rebuilt to a higher standard.",
    ],
    projects: [
      {
        name: "Sky House, 150 Nassau Street",
        location: "New York, NY",
        // CONFIRM: figures below are from the original post. 6sqft gives about 6,600 sq ft and a 1896 completion for the building
        // (post says 6,500 sq ft and 1895); the five-year timeline and the Interior Design ranking come from sources the post
        // cites (Compass listing, Robb Report) that could not be retrieved to link.
        detail:
          "Built by SilverLining, Inc. A 6,500 square foot, four-story penthouse crowning the 1895 American Tract Society Building, designed by David Hotson with interiors by Ghislaine Viñas. An 80-foot stainless-steel slide runs down through the levels. Planning and construction took more than five years, and Interior Design named it one of the best interiors of the last 20 years.",
        sourceName: "6sqft: An 80-foot slide winds through this whimsical FiDi penthouse",
        sourceUrl: "https://www.6sqft.com/an-80-foot-slide-winds-through-this-whimsical-fidi-penthouse/",
      },
      {
        name: "Manhattan Townhouse",
        location: "New York, NY",
        // CONFIRM: Taconic's project page confirms the team and the photographer, but not the oak paneling, bookcases or glass wall
        // (the post cites a Franklin Report review that could not be retrieved to link).
        detail:
          "Built by Taconic Builders, Inc. Delivered with McBride Architects and Alecia Stevens Interiors, the house pairs oak paneling, built-in bookcases and a marble fireplace with a steel-framed glass wall onto the garden.",
        sourceName: "Taconic Builders: Manhattan Townhouse",
        sourceUrl: "https://www.taconicbuilders.com/manhattan-townhouse",
      },
      {
        name: "Gramercy Park Townhouse",
        location: "Gramercy Park, New York, NY",
        // CONFIRM: Sea-Dar's page credits SPAN Architecture, AMP Interiors and Christiane Duncan Interiors, and lists the
        // Architectural Digest feature (Feb 9, 2024). It does not mention the plasterwork, the carved mantel or the historic district,
        // and does not name Anne-Marie Winter (the post does).
        detail:
          "Built by Sea-Dar Construction. Working with SPAN Architecture and designers Anne-Marie Winter and Christiane Duncan, the renovation keeps the original plasterwork and carved mantel alongside new work. It was featured in Architectural Digest.",
        sourceName: "Sea-Dar: Gramercy Park Townhouse",
        sourceUrl: "https://seadar.com/projects/gramercy-park-townhouse/",
      },
      {
        name: "Park Avenue Penthouse",
        location: "Park Avenue, New York, NY",
        // CONFIRM: I-Grace's page confirms every detail below, but it appears to be several years old, so "recent" may not fit.
        detail:
          "Built by I-Grace. A two-story renovation in a new Toll Brothers building with designer Arthur Dunnam: Venetian plaster, refinished walnut floors, smart HVAC and a custom dressing room in high-gloss lacquer and embossed leather.",
        sourceName: "I-Grace: NYC Penthouse Renovation",
        sourceUrl: "https://igrace.com/portfolio/featured-projects/nyc-penthouse-renovation/",
      },
    ],
    hiringView: [
      "Work at this level depends on project managers, superintendents and trades who are comfortable with small sites, high expectations and very little margin for error.",
      "If that describes you and you are open to a confidential conversation, we would be glad to talk.",
    ],
    sources: [
      { name: "6sqft: An 80-foot slide winds through this whimsical FiDi penthouse", url: "https://www.6sqft.com/an-80-foot-slide-winds-through-this-whimsical-fidi-penthouse/" },
      { name: "Taconic Builders: Manhattan Townhouse", url: "https://www.taconicbuilders.com/manhattan-townhouse" },
      { name: "Sea-Dar: Gramercy Park Townhouse", url: "https://seadar.com/projects/gramercy-park-townhouse/" },
      { name: "I-Grace: NYC Penthouse Renovation", url: "https://igrace.com/portfolio/featured-projects/nyc-penthouse-renovation/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-20 */
  {
    slug: "market-insight-new-york-vs-miami-office-demand",
    title: "Market Insight: New York vs Miami Office Demand",
    date: "2026-10-20",
    market: "New York & Miami",
    type: "Market Insight",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7518282642954543104",
    carousel: {
      label: "Slides from the LinkedIn post: New York vs Miami office demand",
      images: ["market-insight-new-york-vs-miami-office-demand-1.jpg", "market-insight-new-york-vs-miami-office-demand-2.jpg", "market-insight-new-york-vs-miami-office-demand-3.jpg", "market-insight-new-york-vs-miami-office-demand-4.jpg", "market-insight-new-york-vs-miami-office-demand-5.jpg"],
      alts: [
        "Slide 1 of 5, Where the office work is going: 32.9 million square feet leased in Manhattan through Q3, the strongest year to date since 2000, and 12 office spaces over 50,000 square feet on the market across Miami-Dade County.",
        "Slide 2 of 5, New York leasing: 78% of Manhattan office leasing in 2026 is new leases and expansions, and renewals have fallen to their lowest share in more than a decade. Source: Avison Young, Manhattan Office Q3 2026.",
        "Slide 3 of 5, New York conversions: 9.5 million square feet of office-to-residential conversions planned to start in 2026, more than double the 4.3 million square feet that began in 2025. Source: Cushman & Wakefield via Bisnow.",
        "Slide 4 of 5, Miami supply: the first new office tower in Miami's urban core since the pandemic, Santander's 1401 Brickell, is due for completion in 2029. Citadel's follows in 2031. Source: Bisnow, September 2026.",
        "Slide 5 of 5, More fit-outs, more conversions, the same people. Miami office pipeline: 2.2 million square feet under construction, the fourth-largest pipeline in the US, and 4.8 million square feet more in planning, led by Citadel's 1.7 million square foot headquarters.",
      ],
    },
    summary:
      "Manhattan office leasing is at its strongest since 2000 and conversions are set to more than double, while Miami has too little office space for demand. Fit-out, conversion and high-rise delivery draw on the same pool of project leaders.",
    intro: [
      "Manhattan has leased 32.9 million square feet of office space through the third quarter of 2026, its strongest year to date since 2000, according to Colliers. Availability has fallen to 12.4%, the lowest level since August 2020.",
      "The nature of the demand matters. New leases and expansions account for 78% of activity this year, and renewals are at their lowest share in more than a decade. Tenants moving into new space need new interiors.", // CONFIRM: 78% figure not found in published coverage
      "At the same time, older stock is leaving the office market. Cushman & Wakefield expects 9.5 million square feet of office-to-residential conversions to start construction in 2026, more than double the 4.3 million square feet that began in 2025.",
      "Miami has the opposite problem. Across Miami-Dade County, only about a dozen office spaces larger than 50,000 square feet are on the market, even as availability falls to 14.6% and asking prices have risen by 8.4% to $68.50 per square foot. The first new office tower in the urban core since the pandemic, Santander's 1401 Brickell, is not due until 2029. Apollo Global Management, Inc. looked for around 250,000 square feet in Miami earlier this year and chose Austin due to limited supply.", // CONFIRM: 1401 Brickell 2029 and Apollo/Austin not found in published coverage
      "The pipeline is growing. Miami had 2.2 million square feet of office space under construction at the end of August, the fourth largest total of the 25 major US markets tracked by CommercialCafe, with another 4.8 million square feet in planning, according to Yardi Matrix. The largest is Citadel's 1.7 million square foot headquarters on Brickell Bay Drive.", // CONFIRM: 2.2M / 4.8M / fourth-largest ranking not found in published coverage
    ],
    hiringView: [
      "Fit-out, conversion and high-rise delivery draw from the same pool of project managers, superintendents and MEP leads. Many are moving from New York to Miami as demand increases.",
      "If you are one of them and want a view of what is coming next, reach out.",
    ],
    sources: [
      { name: "Traded: Manhattan office availability hits lowest level since 2020 as leasing stays strong (Colliers)", url: "https://traded.co/blog/manhattan-office-availability-hits-lowest-level-since-2020-as-leasing-stays-strong/" },
      { name: "CRE Daily: Manhattan office leasing nears pre-Covid availability levels", url: "https://www.credaily.com/?p=222417" },
      { name: "Bisnow: Thanks to an 'alignment of stars', NYC conversions to more than double in 2026 (Cushman & Wakefield)", url: "https://www.bisnow.com/news/new-york/office/alignment-of-stars-cause-nyc-conversions-to-double-in-2026-132414" },
      { name: "Commercial Observer: Miami-Dade office market, Q3 2026 (Savills)", url: "https://commercialobserver.com/2026/10/miami-dade-office-q3/" },
      { name: "CRE Daily: Miami-Dade office rents rise 8.4% as availability falls", url: "https://www.credaily.com/?p=223711" },
      { name: "CRE Daily: Miami office towers target a major supply shortage", url: "https://www.credaily.com/briefs/miami-office-towers-target-a-major-supply-shortage/" },
      { name: "Commercial Observer: Ken Griffin unveils plans for 54-story Citadel HQ in Miami", url: "https://commercialobserver.com/2024/08/ken-griffin-citadel-securities-hq-miami-brickell-bay-drive/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-19 */
  {
    slug: "behind-the-build-jpmorganchase-global-headquarters",
    title: "Behind the Build: JPMorganChase Global HQ, 270 Park Avenue",
    date: "2026-10-19",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-jpmorganchase-global-headquarters.jpg",
    imageAlt: "Behind the Build graphic: JPMorgan Chase headquarters, 270 Park Avenue, showing a sweeping interior staircase and atrium",
    imageCredit: "Image: © Nigel Young, courtesy of Foster + Partners",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7517914889550602241",
    summary:
      "JRM Construction Management delivered the interior build-out of 28 floors, more than 1.3 million square feet, inside JPMorgan Chase's 1,388-foot tower at 270 Park Avenue.",
    facts: [
      ["Project", "JPMorgan Chase Global Headquarters, Interior Build-Out"],
      ["Size", "1.3 Million Square Feet across 28 Floors"],
      ["Location", "270 Park Avenue, Midtown Manhattan"],
    ],
    intro: [
      "Inside the 1,388-foot tower Tishman Speyer developed for JPMorgan Chase, JRM Construction Management delivered the interior build-out of 28 floors, more than 1.3 million square feet of workspace for about 10,000 employees.",
      "The scope covered premium office floors, corporate dining, technology-driven conference centers, health and wellness facilities and security centers, with the project pursuing LEED Platinum, WELL and Fitwel certification. The project was named ENR New York's 2026 Best Project in the Interior category.",
      "An interior program of this size runs like a building project in its own right. Floors are sequenced in parallel, trades are stacked through a live tower, and every finish has to meet the same standard, across every floor.",
    ],
    team: [
      ["Client", "JPMorganChase"],
      ["Development Manager", "Tishman Speyer"],
      ["Base Building Architect", "Foster + Partners"],
      ["Interior Architect", "Gensler"], // CONFIRM: published coverage credits Gensler for only part of the interiors
      ["Base Building Construction Manager", "AECOM Tishman"],
      ["Interior Fit-Out", "JRM Construction Management"],
    ],
    hiringView: [
      "Few project executives, superintendents and MEP coordinators have held that standard across a project of this magnitude for a single occupier. Those who have tend to be known by name.",
      "If you have delivered at this scale and are curious about what else is out there, we would welcome a confidential conversation.",
    ],
    sources: [
      { name: "JRM Construction Management: build-out of JPMorgan Chase Global HQ named ENR New York's Best Project, Interior category", url: "https://www.bisnow.com/biswire/jrm-construction-managements-build-out-of-jpmorgan-chase-global-hq-named-enr-new-yorks-best-project-in-the-interior-category-753" },
      { name: "JRM Construction Management: JPMorgan Global Headquarters interior highlights", url: "https://www.jrmcm.com/jrm-news/jpmorgan-global-headquarters-interior-highlights/" },
      { name: "Hoodline: JRM's JPMorgan Chase HQ build-out wins ENR's top NY interior prize", url: "https://hoodline.com/2026/08/jrm-s-jpmorgan-chase-hq-build-out-wins-enr-s-top-ny-interior-prize/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-16 */
  {
    slug: "behind-the-build-bonhams-us-headquarters-steinway-hall",
    title: "Behind the Build: Bonhams U.S. HQ, Steinway Hall",
    date: "2026-10-16",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-bonhams-us-headquarters-steinway-hall.jpg",
    imageAlt: "Behind the Build graphic: Bonhams U.S. headquarters at Steinway Hall, showing the gallery, the historic rotunda with a grand piano, and the atrium",
    imageCredit: "Images: © Bonhams / Colin Miller",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7516837434639441920",
    summary:
      "Bonhams' new 42,000-square-foot U.S. flagship spans four floors of Steinway Hall on West 57th Street and is about 30% larger than its former Madison Avenue home.",
    facts: [
      ["Project", "Bonhams U.S. Headquarters"],
      ["Size", "42,000 Square Feet"],
      ["Location", "Steinway Hall, 111 West 57th Street, Manhattan"],
    ],
    intro: [
      "Bonhams opened its new U.S. flagship inside Steinway Hall, the 1925 Warren & Wetmore landmark at the base of 111 West 57th Street on Billionaires' Row. Spanning four floors, the new headquarters is approximately 30% larger than the auction house's former Madison Avenue location.",
      "Designed by Gensler, with interior design by Design X Nada, and delivered by JT Magen, the project brings together the restored Steinway Rotunda and an 80-foot glass atrium, with a grand staircase, triple-height gallery and two auction rooms. The space connects the historic hall with the SHoP-designed residential tower that rises above it.",
      "Behind the public galleries sit workspaces for Bonhams' U.S. team, multiple meeting rooms, professional photography studios and centralized warehousing, all delivered within the same footprint.",
      "Projects of this caliber demand careful coordination between contemporary fit-out requirements and historic preservation. Working within a landmarked building requires close attention to existing finishes, specialist trades, lighting and the sequencing of complex interior works.",
    ],
    team: [
      ["Client", "Bonhams"],
      ["Architect", "Gensler"],
      ["Interior Design", "Design X Nada"],
      ["Construction Manager", "J.T. Magen & Company Inc."],
    ],
    hiringView: [
      "The project managers, superintendents and preconstruction leads who deliver work at this level are a small and sought-after group.",
      "If that describes your experience and you are open to a conversation, our door is open.",
    ],
    sources: [
      { name: "Bonhams: announcement of the new New York headquarters", url: "https://bonhams.shorthandstories.com/bonhams-nyc-headquarters" },
      { name: "ArtDependence: Bonhams officially opens its new U.S. flagship", url: "https://artdependence.com/articles/bonhams-officially-opens-its-new-us-flagship/" },
      { name: "Galerie: Bonhams relocates to New York's historic Steinway Hall", url: "https://galeriemagazine.com/bonhams-new-york-steinway-hall/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-15 */
  {
    slug: "behind-the-build-350-park-avenue",
    title: "Behind the Build: 350 Park Avenue, Midtown East",
    date: "2026-10-15",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-350-park-avenue.jpg",
    imageAlt: "Behind the Build graphic: 350 Park Avenue, Midtown East, showing a rendering of the Foster + Partners supertall",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7516468702528167937",
    summary:
      "Demolition is under way at 350 Park Avenue, where a $6.2 billion Foster + Partners supertall is moving forward with a $3.3 billion construction loan and Citadel as anchor tenant.",
    facts: [
      ["Development", "350 Park Avenue"],
      ["Value", "$6.2 Billion"],
      ["Location", "Park Avenue, Midtown East, Manhattan"],
    ],
    intro: [
      "Demolition is underway at 350 Park Avenue, where Citadel, Vornado Realty Trust and Rudin are advancing one of Manhattan's most significant office developments: a new Foster + Partners supertall.", // CONFIRM: published reports name Ken Griffin's KG, not Citadel, as the partner
      "Vornado confirmed in August that the $6.2 billion redevelopment is moving forward, with a $3.3 billion construction loan ready to go.",
      "The 62-story tower will deliver approximately 1.8 million square feet of Class A office space, with Citadel and Citadel Securities committing to roughly 1.05 million square feet as anchor tenants. The completed building is expected to accommodate more than 6,000 people.", // CONFIRM: some reports give 1.8 to 2.0 million sq ft
    ],
    team: [
      ["Development Partners", "Citadel, Vornado Realty Trust and Rudin"],
      ["Architect", "Foster + Partners"],
    ],
    hiringView: [
      "A development of this scale takes years of planning, coordination and execution before the final structure takes shape. Behind every milestone is a team of development managers, preconstruction leads, project directors and engineers helping bring the vision to life.",
      "For those involved in projects like this, the next opportunity often starts long before the current project finishes.",
    ],
    sources: [
      { name: "Mann Report: Vornado and Rudin join Griffin in 350 Park Avenue development (Vornado announcement)", url: "https://www.mannpublications.com/mannreport/2026/08/11/vornado-realty-trust-rudin-join-griffin-in-350-park-ave-development/" },
      { name: "CRE Daily: 350 Park Avenue lands $3.3B loan for NYC office tower", url: "https://www.credaily.com/briefs/350-park-avenue-lands-3-3b-loan-for-nyc-office-tower/" },
      { name: "Commercial Search: Vornado, Rudin join partnership for $6.2B Manhattan project", url: "https://www.commercialsearch.com/news/vornado-rudin-join-partnership-for-6-2b-manhattan-project/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-14 */
  {
    slug: "behind-the-build-the-torch-740-eighth-avenue",
    title: "Behind the Build: The Torch, 740 Eighth Avenue, New York",
    date: "2026-10-14",
    market: "New York",
    type: "Behind The Build",
    image: "the-torch-740-eighth-avenue.jpg",
    imageAlt: "Behind the Build graphic: The Torch, 740 Eighth Avenue, showing the tower rising above the clouds in Midtown Manhattan",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7516115006917275648",
    summary:
      "Extell has closed $1.25 billion in construction financing for The Torch, the tallest building under construction in New York, with roughly 40 of its 60 levels complete.",
    facts: [
      ["Development", "The Torch"],
      ["Value", "$1.3 Billion"],
      ["Location", "740 Eighth Avenue, Times Square, Manhattan"],
    ],
    intro: [
      "Extell closed $1.25 billion in construction financing for The Torch in September. A $1.1 billion senior loan led by JPMorgan and a $150 million mezzanine loan. Roughly 40 of the tower's 60 levels are now complete, with topping out expected in 2027 and completion in the second half of 2028.", // CONFIRM: no published source found for the 2H 2028 completion date
      "Currently the tallest building under construction in New York, the supertall has grown in scope as it climbs. The hotel will now total around 1,800 rooms, up from the 825 originally planned, making it one of the largest hotels in the city, topped by a public observation deck and a 250-foot drop ride. An international hotel brand has signed a 40-year franchise agreement, with the name yet to be announced.", // CONFIRM: published reports give the drop ride as 260 to 300 feet
    ],
    team: [
      ["Developer", "Extell"],
      ["Design Architect", "ODA"],
      ["Architect of Record", "SLCE Architects"],
      ["General Contractor", "Suffolk Construction"],
      ["Senior Lender", "JPMorganChase"],
    ],
    hiringView: [
      "As The Torch rises over Times Square, it is easy to forget the people behind the build. The numerous individuals who spend months and years of their lives developing, designing, managing, and building our skylines often find themselves wondering what's next.",
      "If this is you, feel free to get in touch.",
    ],
    sources: [
      { name: "CRE Daily: Extell Lands $1.25B for Massive Times Square Hotel Tower", url: "https://www.credaily.com/?p=222785" },
      { name: "Bisnow: Extell Arranges Nearly $1.3B for Hotel Supertall", url: "https://bisnow.com/new-york/news/hotel/extell-arranges-nearly-13b-for-hotel-supertall-128460" },
      { name: "New York YIMBY: The Torch Reaches Halfway Point at 740 Eighth Avenue", url: "https://newyorkyimby.com/2026/08/the-torch-reaches-halfway-point-at-740-eighth-avenue-in-times-square-manhattan.html" },
      { name: "Dezeen: The Torch supertall skyscraper in New York", url: "https://www.dezeen.com/2025/06/05/the-torch-supertall-skyscraper-thrill-ride/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-10-13 */
  {
    slug: "the-market-construction-leadership-shortage",
    title: "The Market: Construction Leadership Shortage",
    date: "2026-10-13",
    market: "US-wide",
    type: "The Market",
    image: "the-market-construction-leadership-shortage.jpg",
    imageAlt: "The Market graphic: 349,000 workers needed in 2026, rising to an estimated 456,000 in 2027",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7515769715449823232",
    summary:
      "The construction labor shortage isn't only in the trades. Experienced leadership is getting harder to replace, with 80% of contractors reporting difficulty filling management positions.",
    intro: [
      "The conversation around construction labor shortages often focuses on the trades. But there is another shortage developing further up the organization: experienced leadership.",
      "The construction industry has reported a deficit of roughly 350,000 people in 2026 alone, rising to an estimated 460,000 in 2027.",
      "80% of contractors report difficulty filling management positions, the highest share in three years.", // CONFIRM: AGC/Sage's wording is "salaried positions"; the three-year comparison was not found in the report
    ],
    stats: [
      { value: "349,000", label: "workers needed in 2026.", source: "Associated Builders and Contractors (ABC), 2026 workforce projection" },
      { value: "456,000", label: "estimated workers needed in 2027.", source: "Associated Builders and Contractors (ABC), 2026 workforce projection" },
      { value: "80%", label: "of contractors report difficulty filling salaried positions.", source: "AGC and Sage, 2026 Construction Hiring & Business Outlook" },
    ],
    hiringView: [
      "The professionals who have already delivered complex projects, managed large teams and built lasting relationships are much harder to replace than an open position on a job board might suggest. This is especially true because young talent hasn't been coming up through the ranks.",
      "As construction pipelines expand, this becomes increasingly relevant to contractors and developers. The issue is not finding people. It is finding the right people, with the right experience.",
    ],
    sources: [
      { name: "Associated Builders and Contractors: 2026 construction workforce shortage", url: "https://www.abc.org/wfshortage" },
      { name: "AGC and Sage: 2026 Construction Hiring and Business Outlook", url: "https://www.agc.org/sites/default/files/users/user21902/2026%20Construction%20Hiring%20and%20Business%20Outlook%20Report_Final2.pdf" },
    ],
  },

  /* ---------------------------------------------------------- 2026-08-27 */
  {
    slug: "behind-the-build-80-clarkson-west-village",
    title: "Behind the Build: 80 Clarkson, West Village, New York",
    date: "2026-08-27",
    market: "New York",
    type: "Behind The Build",
    image: "behind-the-build-80-clarkson-west-village.jpg",
    imageAlt: "Behind the Build graphic: 80 Clarkson, West Village, showing a rendering of the two limestone towers beside the Hudson River",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7498669196596359171",
    summary:
      "Both cranes are down and limestone façade installation is close to complete at 80 Clarkson, moving the two-tower West Village project into fit-out ahead of completion this year.",
    facts: [
      ["Development", "80 Clarkson"],
      ["Value", "$1.25 Billion"],
      ["Location", "West Village, Manhattan"],
    ],
    intro: [
      "Both cranes at 80 Clarkson have now come down and limestone façade installation is close to complete, moving the project into fit-out ahead of completion this year.",
      "The two towers, which stand at 490 and 420 feet, were financed with a $985 million construction loan from Cale Street Partners and Farallon Capital Management, the largest residential construction loan issued in New York City since the pandemic.",
    ],
    team: [
      ["Developers", "Zeckendorf Development, Atlas Capital Group and The Baupost Group"],
      ["Design Architect", "COOKFOX Architects"],
      ["Architect of Record", "SLCE Architects"],
      ["General Contractor", "Suffolk Construction"],
    ],
    hiringView: [
      "As 80 Clarkson draws to a close, it is easy to forget the people behind the build. The numerous individuals who have spent months and years of their lives developing, designing, managing, and building our skylines often find themselves wondering what's next.",
      "If this is you, feel free to get in touch.",
    ],
    sources: [
      { name: "Commercial Observer: Manhattan Residential Towers Project Nabs $985M Loan", url: "https://commercialobserver.com/2024/07/manhattan-residential-towers-project-nabs-985m-loan/" },
      { name: "Field Condition: 80 Clarkson construction update, January 2026", url: "https://www.fieldcondition.com/blog/2026/1/29/construction-update-80-clarkson-cookfox" },
    ],
  },

  /* ---------------------------------------------------------- 2026-08-26 */
  {
    slug: "the-market-where-is-the-market-moving",
    title: "The Market: Where Is the Market Moving?",
    date: "2026-08-26",
    market: "US-wide",
    type: "The Market",
    image: "the-market-construction-activity-across-us-markets.jpg",
    imageAlt: "The Market graphic: US map highlighting Arizona, Texas and Florida under the heading Where is the market moving?",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7498308332420665345",
    summary:
      "Construction activity across the US is increasingly differentiated by market and sector. The markets attracting the greatest investment are not necessarily the ones best positioned to deliver it.",
    intro: [
      "Construction activity across the United States is increasingly differentiated by market and sector.",
      "Texas commands nearly $90 billion a year in commercial construction, more than any other state. Dallas–Fort Worth delivered more than 40,000 new apartments in 2024, putting it among the most active multifamily markets in the country. Dallas–Fort Worth is also the second-largest data center market in the U.S., with significant additional capacity under construction.", // CONFIRM: DFW apartments and data center ranking (no published source found)
      "Florida continues to attract large-scale investment on the back of sustained population growth, issuing the second-highest number of residential building permits of any state in 2024, just behind Texas.", // CONFIRM: no published source found
      "Arizona has become the nation's highest per-capita market for commercial construction spending, driven in part by advanced manufacturing and the rapidly expanding data center ecosystem around Phoenix and Mesa.",
    ],
    stats: [
      { value: "$89.7B", label: "annual commercial construction spending in Texas, more than any other state.", source: "Twisted Nail report, via Construction Dive" },
      { value: "No. 1", label: "Arizona's rank for commercial construction spending per capita.", source: "Twisted Nail report, via Construction Dive" },
    ],
    hiringView: [
      "What is interesting is that the markets attracting the greatest investment are not necessarily the ones best positioned to deliver it.",
      "For contractors and developers, understanding where opportunity is moving is just one part of the question. The other is whether the market genuinely has the people capable of delivering the projects.",
    ],
    sources: [
      { name: "Construction Dive: Texas and Arizona top states for commercial construction spending", url: "https://www.constructiondive.com/news/texas-arizona-top-states-commercial-construction-spending/749408/" },
    ],
  },

  /* ---------------------------------------------------------- 2026-08-25 */
  {
    slug: "paterson-perspective-we-build-the-teams-that-build-your-skyline",
    seoTitle: "We Build the Teams That Build Your Skyline | Paterson",
    title: "Paterson Perspective: We Build the Teams That Build Your Skyline",
    date: "2026-08-25",
    market: "US-wide",
    type: "Paterson Perspective",
    image: "paterson-perspective-construction-is-delivered-by-people.jpg",
    imageAlt: "Paterson Perspective graphic: We build the teams that build your skyline",
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7498041692957274112",
    summary:
      "Paterson works at the intersection of people, construction and real estate, helping contractors, developers and owner's representatives identify the people capable of delivering complex projects.",
    intro: [
      "Paterson works at the intersection of people, construction and real estate.",
      "We work with General Contractors, Construction Managers, Developers and Owners' Representatives across the United States, helping them identify the people capable of delivering complex projects and building the businesses behind them.",
      "Our focus is the people who have the greatest influence on project delivery and growth: from Estimators and Preconstruction Managers through Project Managers, Project Executives and senior operational leadership.",
      "We take a deliberate approach to understanding the market, the business and the people within it.",
    ],
    hiringHeading: "Our Approach",
    hiringView: [
      "Construction is ultimately delivered by people. We are focused on finding the ones who make a difference.",
    ],
    sources: [],
  },
];
