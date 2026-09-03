# Experiment 3 — Personal Portfolio using Semantic HTML5

## Aim
To create a responsive personal portfolio website using Semantic HTML5, CSS Flexbox, CSS Grid, CSS Variables, and Media Queries.

---

## Technologies Used
- **HTML5** — Semantic structure
- **CSS3** — Styling, Flexbox, Grid, Variables, Media Queries
- **Vanilla JavaScript** — Mobile navigation toggle

---

## Pages
| Page | File | Purpose |
|------|------|---------|
| Home | `index.html` | Introduction, skills, projects |
| About | `about.html` | Education, skills, interests, career objective |
| Contact | `contact.html` | Contact info, social links, contact form |

---

## Features Demonstrated

### 1. Semantic HTML5 Tags
| Tag | Where Used |
|-----|-----------|
| `<header>` | Top section with logo and navigation (all pages) |
| `<nav>` | Navigation links (all pages) |
| `<main>` | Primary content area (all pages) |
| `<section>` | Hero, skills, projects, about, contact sections |
| `<article>` | Project cards, about cards, contact cards |
| `<footer>` | Bottom section with copyright (all pages) |

### 2. CSS Flexbox
| Where Used | Purpose |
|-----------|---------|
| Header `.container` | Space between logo and nav |
| `.nav-links` | Horizontal navigation links |
| `.hero-buttons` | Side-by-side buttons |
| `.project-tags` | Wrapping tag badges |
| `.contact-item` | Icon + text alignment |
| `.social-icons` | Social link buttons |

### 3. CSS Grid
| Where Used | Purpose |
|-----------|---------|
| `.skills-grid` | 3-column skills layout |
| `.projects-grid` | 2-column projects layout |
| `.about-grid` | 2-column about page layout |
| `.contact-grid` | 2-column contact page layout |

### 4. CSS Variables
Defined in `:root`:
```css
--primary-color: #2563eb;
--secondary-color: #7c3aed;
--background-color: #f8fafc;
--text-color: #1e293b;
--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 2rem;
--spacing-xl: 3rem;
```

### 5. Media Queries
| Breakpoint | Target | Changes |
|-----------|--------|---------|
| `<= 768px` | Mobile | Single column, hamburger menu, stacked buttons |
| `769px – 1024px` | Tablet | 2-column grids |
| `> 1024px` | Desktop | Full layout (3-column skills, 2-column projects) |

---

## How to Run
1. Open `index.html` in any web browser.
2. Navigate between pages using the navigation links.
3. No server or build tool is needed.

---

## How to Test Responsiveness

### Using Chrome DevTools
1. Open `index.html` in Chrome.
2. Press **F12** to open DevTools.
3. Click the **device toolbar icon** (📱) or press **Ctrl+Shift+M**.
4. Test these breakpoints:

| View | Width | Expected Behavior |
|------|-------|-------------------|
| Mobile | ≤ 768px | Single column, hamburger menu, stacked buttons |
| Tablet | 769–1024px | Two-column grids |
| Desktop | > 1024px | Full multi-column layout |

---

## Semantic HTML Explanation

| Tag | Purpose |
|-----|---------|
| `<header>` | Contains introductory content like logo and navigation |
| `<nav>` | Contains navigation links for the website |
| `<main>` | The main content area — only one per page |
| `<section>` | Groups related content thematically |
| `<article>` | Self-contained content that could be reused independently |
| `<footer>` | Contains footer information like copyright |

Semantic HTML helps:
- **Search engines** understand the page structure (SEO)
- **Screen readers** navigate content for accessibility
- **Developers** read and maintain clean code

---

## Viva Explanation

### What is viewport?
The viewport is the visible area of a web page in the browser. On mobile devices, the viewport is smaller than on desktops. The `<meta name="viewport">` tag controls how the page scales on different devices.

### px vs % vs em vs rem
| Unit | Description |
|------|------------|
| `px` | Fixed pixel value. Does not change with parent or root |
| `%` | Relative to the parent element's size |
| `em` | Relative to the parent element's font size |
| `rem` | Relative to the root (`<html>`) element's font size |

### CSS Box Model
Every HTML element is a rectangular box with four layers:
1. **Content** — The actual text/image
2. **Padding** — Space between content and border
3. **Border** — The edge around padding
4. **Margin** — Space outside the border

### Components of Box Model
- Content
- Padding
- Border
- Margin

### CSS Selector
A CSS selector targets HTML elements to apply styles.
- **Element selector**: `p { }` — selects all `<p>` tags
- **Class selector**: `.card { }` — selects elements with `class="card"`
- **ID selector**: `#hero { }` — selects the element with `id="hero"`

### ID vs Class
| Feature | ID | Class |
|---------|-----|-------|
| Selector | `#name` | `.name` |
| Uniqueness | Must be unique per page | Can be used on multiple elements |
| Use case | One specific element | Group of similar elements |
