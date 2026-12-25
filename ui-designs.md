# OPEN SOURCE JUBA
## Website UI Design Specification — Revised

**Tagline:** Build Together. Contribute Globally.

**Pages:** Landing Page, About Us, Team, Community, Blog.

---

# 1. Brand Identity

## Colour palette

Use this palette consistently throughout the website.

| Colour | Hex | Usage |
|---|---|---|
| Deep Navy | `#1F2E4A` | Primary brand colour, headings, buttons |
| Charcoal | `#343A40` | Dark sections, footer, terminal interfaces |
| Cool Grey | `#CED4DA` | Borders, dividers and secondary surfaces |
| Off White | `#F8F9FA` | Main page background and cards |

Do not introduce green or gold as additional brand colours.

## Typography

Use Sansation (300, 400 and 700, each with italics).

- Large, bold headlines.
- Clear section headings.
- Readable body text.
- Monospaced typography for code demonstrations.

## Visual direction

Create a professional, modern developer-community website with:
- Generous whitespace.
- Clean layouts.
- Rounded cards.
- Subtle shadows and borders.
- Interactive code illustrations.
- Strong typography.
- Purposeful animations.

Avoid generic NGO templates, unnecessary decorative graphics and excessive glass effects.

---

# 2. Navigation Header — Updated

The navigation must be consistent across all pages.

## Desktop navigation

Create a clean, minimal, sticky navigation header.

**Left side — Logo**

Display the official Open Source Juba logo and organization name.

The entire logo/brand area must be clickable and navigate to `/`, the landing page.

**Right side — Navigation links**

Display only these four navigation links:

1. About Us — `/about`
2. Team — `/team`
3. Community — `/community`
4. Blog — `/blog`

**Important navigation requirements:**

- Do not include a separate Home or Landing Page navigation item.
- The logo is the only Home navigation link.
- Do not add additional navigation links.
- Highlight the currently active page.
- Use subtle hover transitions.
- Keep the navigation spacious and balanced.
- On smaller screens, use a mobile menu containing the same four links.
- The logo must remain visible and clickable on mobile.

## Header appearance

- Background: `#F8F9FA` or white.
- Text: `#1F2E4A`.
- Subtle bottom border using `#CED4DA`.
- Rounded container or restrained floating header treatment.
- Comfortable horizontal spacing.
- Accessible keyboard focus states.

The navigation should feel minimal rather than crowded.

---

# 3. Landing Page — `/`

The landing page should be the richest and most interactive page.

## Section 1: Hero

Small introductory label:

OPEN SOURCE COMMUNITY · SOUTH SUDAN

Headline:

**Building Together. Contributing Globally.**

Description:

Open Source Juba is a community-driven initiative empowering developers, students and young innovators in South Sudan to learn, collaborate and contribute to open-source software projects around the world.

Buttons:
- Join the Community
- Explore Our Mission

Supporting text:

Learn. Build. Collaborate. Contribute.

### Interactive developer workspace

Create a realistic code-editor illustration using React and CSS.

Include:
- File explorer.
- Code editor.
- Terminal panel.
- Git activity indicator.
- File switching.
- Python and JavaScript examples.
- Expandable terminal.

Example project:

```text
open-source-juba/
├── README.md
├── CONTRIBUTING.md
├── src/
│   └── community.py
├── tests/
│   └── test_community.py
└── LICENSE
```

Example code:

```python
def build_community():
    skills = ["learn", "collaborate", "contribute"]

    for skill in skills:
        print(f"Open Source Juba: {skill}")

build_community()
```

Visitors should be able to switch files and see simulated terminal output. Do not execute arbitrary code or require a backend for this demonstration.

## Section 2: Community Introduction

Headline:

**A Community Built Around Open Source**

Explain the organization's purpose and its commitment to connecting South Sudanese developers with global open-source opportunities.

Include a Git contribution workflow illustration:

```text
Find an issue
     ↓
Fork a repository
     ↓
Make changes
     ↓
Submit a pull request
     ↓
Collaborate globally
```

## Section 3: Our Programmes

Present four programme cards:

1. Open Source Academy.
2. Developer Connect.
3. Open Source Juba Innovation Challenge.
4. Open Source for South Sudan.

Each card should have a description and a clear link to learn more.

## Section 4: First Contribution Experience

Headline:

**Your First Open Source Contribution Starts Here**

Create an interactive four-stage contribution demonstration:

- Find an issue.
- Make a change.
- Submit a pull request.
- Collaborate and learn.

Use simulated GitHub-style interface elements and a clickable progression between the stages.

## Section 5: Technology Ecosystem

Introduce technologies developers may encounter:

- Git.
- GitHub.
- Python.
- JavaScript.
- Linux.
- PostgreSQL.
- React.
- Django.

Use text-based labels rather than unnecessary icons.

Include a custom Git branch and commit visualization.

## Section 6: Local Problems, Global Collaboration

Headline:

**Building Technology That Matters**

Show potential focus areas:
- Education.
- Agriculture.
- Healthcare.
- Financial inclusion.
- Transportation and logistics.
- Environment.
- Civic technology.

Make clear these are areas of interest, not completed projects.

## Section 7: Community Participation

Show opportunities for:
- Developers.
- University students.
- Designers.
- Technical writers.
- Testers.
- Documentation contributors.
- Project maintainers.
- Technology enthusiasts.

## Section 8: Projects

Create a community project showcase.

Each project card should support:
- Name.
- Description.
- Category.
- Technologies.
- GitHub repository.
- Project status.

Only show actual projects when they exist.

## Section 9: Events

Show upcoming workshops, meetups and community activities.

Do not fabricate event dates or previous events.

## Section 10: Partners

Show confirmed organizational partners only. Prospective partners must not be presented as established partners.

## Section 11: Final CTA

Use a deep navy section.

Headline:

**The Future of Technology in South Sudan Is Something We Can Build Together.**

Buttons:
- Join Open Source Juba.
- Partner With Us.

## Section 12: Footer

Use the updated oversized footer design described in Section 8.

---

# 4. About Us — `/about`

## Hero

**Building a Stronger Open-Source Community in South Sudan**

## Our Story

Explain the motivation behind establishing Open Source Juba:
- Practical software development opportunities.
- Access to open-source education.
- Collaboration between developers.
- Mentorship and knowledge sharing.
- Global participation.

## Mission

To empower South Sudanese developers, students and young innovators through open-source education, collaborative software development, mentorship and technology-driven innovation.

## Vision

A thriving South Sudanese technology ecosystem actively participating in global open-source development and building sustainable local and global solutions.

## Values

- Collaboration.
- Openness.
- Learning.
- Innovation.
- Inclusion.
- Transparency.
- Community ownership.

## Programmes

Showcase the four organizational programmes.

## Geographic Scope

Explain that the initiative intends to serve communities across South Sudan, starting in Juba.

Finish with a community CTA.

---

# 5. Team — `/team`

## Hero

**The People Behind the Community**

Explain the importance of people, knowledge sharing and collaboration.

## Leadership

Create professional profile cards supporting:
- Photograph.
- Full name.
- Position.
- Biography.
- Professional background.
- LinkedIn.
- GitHub.

Only display actual appointed team members.

## Organizational Structure

Show the proposed structure:
- Governing Board.
- Executive Director / Community Director.
- Programmes and Training.
- Technology and Projects.
- Community and Events.
- Partnerships and Finance.

Clearly distinguish proposed positions from confirmed appointments.

## Volunteer Section

Invite people to support:
- Technical mentorship.
- Workshop facilitation.
- Community coordination.
- Documentation.
- Event organization.
- Partnerships.

---

# 6. Community — `/community`

## Hero

**Learn, Connect and Contribute Together**

## Who Can Join?

- Beginner developers.
- Experienced developers.
- University students.
- Designers.
- Technical writers.
- Open-source contributors.
- Technology enthusiasts.

## Community Activities

- Open-source workshops.
- Developer meetups.
- Mentorship sessions.
- Collaborative projects.
- Technical discussions.
- Innovation challenges.

## First Contribution South Sudan

Explain the beginner contribution journey:
1. Learn Git and GitHub.
2. Understand open-source licences.
3. Find beginner-friendly issues.
4. Make a contribution.
5. Submit a pull request.
6. Collaborate with maintainers.

## Community Channels

Provide functional links to established channels when available.

## Membership Form

Fields:
- Full name.
- Email.
- City or country.
- Area of interest.
- Technical skills or experience level.
- GitHub profile (optional).
- Reason for joining.

Connect the form to a real submission endpoint when backend functionality is implemented. Never simulate a successful registration without submitting the information.

---

# 7. Blog — `/blog`

## Hero

**Ideas, Knowledge and Stories from the Open-Source Community**

## Featured Article

Display:
- Cover image.
- Category.
- Title.
- Summary.
- Author.
- Publication date.
- Read article link.

## Categories

- Open Source.
- Programming.
- Git and GitHub.
- Developer Tutorials.
- Community Updates.
- Technology and Innovation.

## Latest Articles

Create responsive article cards with:
- Image.
- Category.
- Title.
- Excerpt.
- Author.
- Date.
- Reading time.

## Article Details

Provide a reusable article layout with:
- Title.
- Author.
- Publication date.
- Cover image.
- Article body.
- Related articles.
- Sharing links.

## Newsletter

Only display a newsletter subscription feature when a working subscription mechanism exists.

---

# 8. Footer Design — New Reference Direction

The footer should be a distinctive visual feature of the website.

Use the supplied Datavizz footer screenshot as a layout and composition reference, not as an asset to copy.

The Open Source Juba footer should have a similar oversized, editorial, minimalist appearance.

## 8.1 Overall appearance

Create a large, nearly full-width footer panel with:

- Deep charcoal background: `#343A40`, or a darker charcoal variation.
- Large rounded bottom-left and bottom-right corners.
- Generous internal padding.
- Subtle ambient lighting effects.
- A large white Open Source Juba wordmark.
- Minimal supporting information.
- A clear top and bottom content arrangement.

The footer should appear as a large rounded panel inset slightly from the browser edges, with the page's off-white background visible around it.

Suggested desktop dimensions:
- Width: approximately 98% of the viewport.
- Horizontal internal padding: 6–7%.
- Top and bottom spacing: generous.
- Border radius: approximately 32–40px.

## 8.2 Background lighting

Create subtle atmospheric lighting behind the footer content.

Use CSS radial gradients:
- A restrained navy-blue glow.
- A subtle muted purple glow.
- A very faint burgundy glow.

These should blend naturally into the charcoal background.

Do not use animated glowing effects. Keep the background static and lightweight.

The ambient lighting is a supporting visual effect, not a new brand palette.

## 8.3 Top row

Arrange the upper footer into two horizontal areas.

**Left area — Contact**

Small label:

GET IN TOUCH

Below it:

**Let's build together.**

Display the organization's official contact email once it has been established.

The email should be a functional mailto link.

Do not invent an email address.

**Right area — Navigation**

Display:
- About Us
- Team
- Community
- Blog

These links should navigate to their respective pages.

Keep them horizontally aligned on desktop.

## 8.4 Large organization wordmark

This is the most important visual element of the footer.

Display:

**OPEN SOURCE JUBA**

Use:
- Very large white typography.
- Heavy or bold font weight.
- Tight letter spacing.
- A wide wordmark spanning most of the footer width.
- Responsive font sizing using `clamp()`.

The wordmark should dominate the middle/lower section of the footer.

If the organization has an official logo, use it alongside the wordmark.

Do not recreate the Datavizz logo or use its graphic mark.

The Open Source Juba wordmark must remain readable on smaller screens. It may wrap into two lines or scale down responsively.

## 8.5 Bottom row

Create a horizontal bottom arrangement.

**Left side:**

Copyright:

`© [current year] Open Source Juba. All rights reserved.`

**Right side:**

Social links:
- GitHub.
- LinkedIn.
- Facebook.
- X.

Use simple text links rather than decorative social icon collections.

Only show links to accounts that have actually been established.

## 8.6 Footer responsiveness

On mobile:

- Stack the contact and navigation areas.
- Keep the oversized wordmark prominent.
- Allow the wordmark to wrap naturally.
- Stack the copyright and social links.
- Keep adequate spacing.
- Preserve the rounded footer container.
- Prevent horizontal overflow.

## 8.7 Footer interaction

- Navigation links should have subtle opacity or underline hover transitions.
- Email should open the user's email application.
- Social links should open the appropriate external profiles.
- All links should have accessible focus states.

The footer should feel like a deliberate closing statement for the organization, not a standard collection of small footer columns.

---

# 9. Interactive Experiences

Prioritize:
1. Interactive code editor.
2. Simulated terminal.
3. First contribution journey.
4. Git branching and commit visualization.
5. Responsive navigation.
6. Blog category filtering.
7. Subtle card interactions.
8. Accessible scroll-reveal effects.

Use React state for local interactions.

Respect `prefers-reduced-motion`.

Do not add animations merely for decoration.

---

# 10. Reusable Components

Suggested component structure:

```text
components/
├── layout/
│   ├── PublicHeader.jsx
│   ├── MobileNavigation.jsx
│   ├── PublicFooter.jsx
│   └── PageLayout.jsx
│
├── common/
│   ├── Button.jsx
│   ├── SectionHeading.jsx
│   ├── Container.jsx
│   ├── Badge.jsx
│   └── CallToAction.jsx
│
├── landing/
│   ├── HeroSection.jsx
│   ├── CodeEditorDemo.jsx
│   ├── TerminalDemo.jsx
│   ├── ContributionJourney.jsx
│   ├── GitWorkflowVisualization.jsx
│   ├── ProgrammeSection.jsx
│   ├── TechnologySection.jsx
│   ├── FocusAreasSection.jsx
│   ├── ProjectsSection.jsx
│   ├── EventsSection.jsx
│   └── PartnersSection.jsx
│
├── about/
│   ├── MissionVision.jsx
│   ├── OurStory.jsx
│   └── ValuesSection.jsx
│
├── team/
│   ├── TeamMemberCard.jsx
│   └── OrganizationalStructure.jsx
│
├── community/
│   ├── CommunityActivityCard.jsx
│   ├── MembershipForm.jsx
│   └── FirstContributionSection.jsx
│
└── blog/
    ├── FeaturedArticle.jsx
    ├── BlogCard.jsx
    ├── BlogGrid.jsx
    └── CategoryFilter.jsx
```

---

# 11. Technology Stack

- React.
- Vite.
- Tailwind CSS.
- React Router.
- Lucide React, only where icons have a genuine interface purpose.

The initial website can be static and content-driven.

Keep content separate from presentation so real organizational information can be added without rebuilding the components.

---

# 12. Responsive Design and Accessibility

Support:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

Requirements:
- No horizontal overflow.
- Responsive navigation.
- Responsive code editor.
- Readable wordmark on mobile.
- Keyboard-accessible interactions.
- Visible focus states.
- Semantic HTML.
- Accessible colour contrast.
- Proper image descriptions.
- Reduced-motion support.
- Optimized images.
- Lightweight CSS effects.

---

# 13. Implementation Order

**Phase 1 — Foundation**
- Set up React and Tailwind.
- Configure brand colours and typography.
- Build navigation.
- Build the new oversized footer.
- Configure responsive layouts.

**Phase 2 — Landing Page**
- Hero and developer workspace.
- Interactive contribution journey.
- Programmes.
- Technology ecosystem.
- Projects, events and partners.
- Final CTA.

**Phase 3 — Organization Pages**
- About Us.
- Team.
- Community.

**Phase 4 — Blog**
- Blog listing.
- Categories.
- Article layout.

**Phase 5 — Quality Assurance**
- Test all navigation.
- Test footer responsiveness.
- Test interactive demonstrations.
- Check accessibility.
- Check performance.
- Verify links and content accuracy.

---

# 14. Final Design Requirements

The final website must follow these important decisions:

1. The logo is the Home link.
2. The navbar contains only About Us, Team, Community and Blog.
3. There is no separate Home navigation item.
4. The footer follows the oversized dark editorial design reference.
5. The footer prominently displays the Open Source Juba wordmark.
6. The footer includes contact information, navigation, copyright and social links.
7. The supplied colour palette remains the website's primary identity.
8. No AI-generated-looking icons, robot illustrations, sparkles or unnecessary decorative iconography.
9. The landing page should have meaningful interactive developer experiences.
10. Do not fabricate team members, projects, partners, achievements or organizational statistics.

**Overall direction:** A polished, technically expressive developer community website with minimal navigation, a distinctive oversized footer and a landing page that demonstrates the values of open-source collaboration.