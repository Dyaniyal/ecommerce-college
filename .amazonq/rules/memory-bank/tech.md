# Technology Stack

## Programming Languages

### HTML5
- **Version**: HTML5 standard
- **Usage**: Semantic markup for all pages
- **Features Used**: 
  - Semantic elements (header, nav, main, section, footer)
  - Form elements with validation attributes
  - Data attributes for dynamic content

### CSS3
- **Version**: CSS3 standard
- **Usage**: Styling for public site and admin panel
- **Features Used**:
  - CSS Custom Properties (Variables)
  - Flexbox for layout
  - CSS Grid for complex layouts
  - Media queries for responsive design
  - Transitions and animations

### JavaScript
- **Version**: ES6+ (ECMAScript 2015+)
- **Usage**: All application logic and interactivity
- **Features Used**:
  - Arrow functions
  - Template literals
  - Destructuring
  - Spread operator
  - Array methods (map, filter, reduce, find)
  - localStorage API
  - DOM manipulation
  - Event handling

## Build System

### No Build Process Required
- **Pure Vanilla Stack**: No transpilation or bundling needed
- **Direct Browser Execution**: All code runs natively in modern browsers
- **No Package Manager**: No npm, yarn, or other dependency management
- **Static File Serving**: Can be served from any web server or opened directly

## Dependencies

### Zero External Dependencies
- **No Frameworks**: No React, Vue, Angular, or other frameworks
- **No Libraries**: No jQuery, Lodash, or utility libraries
- **No CSS Frameworks**: No Bootstrap, Tailwind, or other CSS frameworks
- **Self-Contained**: All code written from scratch

## Data Storage

### localStorage
- **Purpose**: Client-side data persistence
- **Storage Keys**:
  - `products`: Array of product objects
  - `users`: Array of registered user objects
  - `orders`: Array of order objects
  - `cart`: Current user's shopping cart
  - `currentUser`: Currently logged-in user session
- **Capacity**: ~5-10MB depending on browser
- **Persistence**: Data survives page refreshes and browser restarts

## Browser Compatibility

### Target Browsers
- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 11+
- **Edge**: 79+ (Chromium-based)

### Required Features
- ES6+ JavaScript support
- localStorage API
- CSS Grid and Flexbox
- CSS Custom Properties

## Development Commands

### Running the Application
```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Use a simple HTTP server (recommended)
python3 -m http.server 8000
# Then navigate to http://localhost:8000

# Option 3: Use Node.js http-server
npx http-server -p 8000
```

### No Build Commands
- No compilation step
- No bundling process
- No dependency installation
- No transpilation required

## Development Environment

### Recommended Tools
- **Code Editor**: VS Code, Sublime Text, or any text editor
- **Browser DevTools**: Chrome DevTools or Firefox Developer Tools
- **Local Server**: Python SimpleHTTPServer or Node.js http-server (optional but recommended)

### File Watching
- Not required - changes are immediately reflected on page refresh
- No hot module replacement needed

## Deployment

### Static Hosting Options
- **GitHub Pages**: Push to gh-pages branch
- **Netlify**: Drag and drop deployment
- **Vercel**: Connect repository for automatic deployment
- **AWS S3**: Upload files to S3 bucket with static hosting
- **Any Web Server**: Apache, Nginx, or any HTTP server

### Deployment Steps
1. Copy all files to hosting service
2. Ensure index.html is at root
3. No environment variables or configuration needed
4. Application is immediately ready to use

## Performance Considerations

### Optimization Strategies
- **Minimal HTTP Requests**: All resources are local
- **No External Dependencies**: Faster load times
- **localStorage Caching**: Data persists without server calls
- **CSS Variables**: Efficient theming without preprocessors
- **Vanilla JS**: No framework overhead

### Limitations
- localStorage size limits (~5-10MB)
- No server-side validation
- Data not shared across devices
- Not suitable for production e-commerce without backend
