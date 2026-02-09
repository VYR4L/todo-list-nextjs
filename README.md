# Todo List - MVVM Architecture with Material UI

A modern, scalable todo list application built with **Next.js 15**, **TypeScript**, **Material UI v6**, following **MVVM architecture** and **Atomic Design** principles.

## 🎯 Features

### Core Functionality
- ✅ **Create, Read, Update, Delete (CRUD)** tasks
- ✅ **Task categorization** (Work, Personal, Shopping, Health, Other)
- ✅ **Priority levels** (High, Medium, Low)
- ✅ **Due dates** with date picker
- ✅ **Task descriptions** for detailed notes
- ✅ **Completion tracking** with timestamps
- ✅ **LocalStorage persistence** - data saved across sessions

### Advanced Features
- 🔍 **Advanced filtering** by status, category, priority, and search
- 📊 **Dashboard analytics** with KPIs and progress visualization
- 🎨 **7 dynamic theme schemes** (See below)
- 🌓 **Light/Dark mode** toggle
- 📱 **Fully responsive** design
- ♿ **WCAG 2.2 Level AA** accessibility compliance
- ✨ **Smooth animations** with Framer Motion

## 🎨 Theme Schemes

The application supports **7 unique design systems**:

1. **Minimalist** - Clean and simple with subtle elements
2. **Neubrutalism** - Bold borders, solid shadows, high contrast
3. **Aurora** - Vibrant gradients inspired by aurora borealis
4. **Glassmorphism** - Frosted glass effect with backdrop blur
5. **Claymorphism** - Soft, clay-like design with inner shadows
6. **Bauhaus** - Geometric design with primary colors
7. **Organic Flow** - Natural, flowing design with earthy tones

Each theme can be used in **light or dark mode**, providing **14 total visual variations**.

## 🏗️ Architecture

### MVVM Pattern
```
┌─────────────────────────────────────────────────┐
│                    VIEW                          │
│  (React Components - Atomic Design)              │
│  • Atoms (Buttons, Inputs, Badges)               │
│  • Molecules (TaskItem, AddTaskForm)             │
│  • Organisms (TaskList, Dashboard, Filters)      │
│  • Templates (MainLayout)                        │
└────────────────┬────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────┐
│                 VIEWMODEL                        │
│  (useTodoViewModel Hook)                         │
│  • Business Logic                                │
│  • State Management                              │
│  • Computed Properties (stats, filtered data)    │
│  • Action Handlers                               │
└────────────────┬────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────┐
│                   MODEL                          │
│  (Services & Types)                              │
│  • StorageService (LocalStorage operations)      │
│  • Type Definitions (ITask, ITaskStats, etc.)    │
└─────────────────────────────────────────────────┘
```

### Folder Structure
```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout with ThemeRegistry
│   ├── page.tsx            # Main application page
│   └── globals.css         # Global styles
├── components/             # Atomic Design hierarchy
│   ├── atoms/              # Base components
│   │   ├── TaskInput.tsx
│   │   ├── PriorityBadge.tsx
│   │   └── CategoryBadge.tsx
│   ├── molecules/          # Composite components
│   │   ├── TaskItem.tsx
│   │   └── AddTaskForm.tsx
│   ├── organisms/          # Complex components
│   │   ├── TaskList.tsx
│   │   ├── TaskFilters.tsx
│   │   └── Dashboard.tsx
│   └── templates/          # Page layouts
│       └── MainLayout.tsx
├── hooks/                  # Custom React hooks
│   ├── useTodoViewModel.ts # ViewModel (MVVM)
│   └── useThemeRegistry.ts # Theme management
├── services/               # Business logic & data
│   └── storageService.ts   # LocalStorage CRUD
├── theme/                  # Theme system
│   ├── schemes/            # 7 theme definitions
│   ├── ThemeRegistry.tsx   # MUI + next-themes setup
│   ├── muiTheme.ts         # MUI configuration
│   └── constants.ts        # Theme constants
└── types/                  # TypeScript definitions
    ├── todo.types.ts       # Task interfaces
    └── theme.types.ts      # Theme interfaces
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Installation

1. **Clone the repository** (or use the existing project)
   ```bash
   cd todo-list-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Code Quality Standards

### Naming Conventions
- **Components**: PascalCase (e.g., `TaskItem`, `AddTaskForm`)
- **Hooks & Functions**: camelCase (e.g., `useTodoViewModel`, `createTask`)
- **Interfaces**: Prefix 'I' (e.g., `ITask`, `ITaskStats`)
- **Types**: Prefix 'T' (e.g., `TCategory`, `TPriority`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `DEFAULT_THEME_SCHEME`)

### Component Principles
- **Atomic Design**: Components organized by complexity level
- **Single Responsibility**: Each component has one clear purpose
- **No Side Effects in Atoms**: Pure UI components at the base level
- **Props Validation**: Full TypeScript typing for all props
- **Accessibility First**: ARIA labels, keyboard navigation, screen reader support

### State Management
- **Centralized Logic**: All business logic in ViewModel
- **Computed Properties**: Statistics and filtered data cached with useMemo
- **Immutable Updates**: State never mutated directly
- **Persistence**: Automatic LocalStorage sync

## 📊 Dashboard Features

The analytics dashboard provides:

- **Overall Completion Rate**: Circular progress indicator
- **Task Counts**: Total, Completed, Pending, Completion %
- **Category Breakdown**: Progress bars for each category
- **Priority Distribution**: Visual breakdown by priority level
- **Animated Transitions**: Smooth visual feedback on data changes

## ♿ Accessibility

Compliant with **WCAG 2.2 Level AA** standards:

- ✅ **Semantic HTML**: Proper heading hierarchy and landmarks
- ✅ **ARIA Labels**: Dynamic labels for all interactive elements
- ✅ **Keyboard Navigation**: Full keyboard support
- ✅ **Screen Reader**: Descriptive text for all visual elements
- ✅ **Color Contrast**: Meets AA contrast ratios
- ✅ **Focus Indicators**: Clear focus states
- ✅ **Live Regions**: Status updates announced to screen readers

## 🛠️ Technology Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript 5.x |
| **UI Library** | Material UI v6 |
| **Styling** | Emotion (CSS-in-JS) |
| **Animations** | Framer Motion |
| **Theme** | next-themes |
| **Date Utils** | date-fns |
| **Icons** | MUI Icons |

## 📝 Usage Examples

### Adding a Task
1. Fill in the task title (required)
2. Optionally add description, priority, category, and due date
3. Click "Add Task"

### Filtering Tasks
- Use the **search bar** to find tasks by title/description
- Toggle **status filters** (Pending, Completed, All)
- Click **category chips** to filter by category
- Click **priority chips** to filter by priority
- Clear all filters with the "Clear Filters" button

### Theme Customization
1. Click the **palette icon** in the header
2. Select from 7 theme schemes
3. Use the **sun/moon icon** to toggle light/dark mode
4. Preferences are saved in localStorage

## 🔒 Data Persistence

- All task data is stored in **browser localStorage**
- Data persists across sessions and page refreshes
- No server or database required
- Perfect for personal use and privacy

## 📦 Build Output

The production build includes:
- Optimized JavaScript bundles
- Server-side rendering (SSR) support
- Static page generation where possible
- Automatic code splitting

## 🤝 Contributing

This project follows clean code principles:
1. Follow the established folder structure
2. Maintain naming conventions
3. Write accessible components with ARIA labels
4. Add TypeScript types for all new code
5. Test responsiveness on multiple screen sizes

## 📄 License

This project is open source and available for personal and commercial use.

## 🎓 Learning Resources

This project demonstrates:
- **MVVM Architecture** in React
- **Atomic Design** methodology
- **Component composition** patterns
- **Custom hooks** for logic separation
- **Theme system** implementation
- **Accessibility** best practices
- **TypeScript** advanced patterns

---

**Built with ❤️ using Next.js, TypeScript, and Material UI**

