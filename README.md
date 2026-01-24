# Arqua

An iOS application for rating water quality from different zones in your area.

## Overview

Arqua empowers users to share and discover water quality information in their community. Users can rate water quality based on three key factors:
- **Taste**: How the water tastes
- **Odor**: Any smell or odor from the water
- **Sanitary**: Overall cleanliness and safety perception

## Features

### Implemented ✅
- **Navigation System**: Complete navigation flow with NavigationStack
- **Home Screen**: Welcome screen with three main navigation options
- **Map View**: Placeholder for water quality zone visualization
- **Rating Screen**: Interface for submitting water quality ratings
- **History View**: View past water quality ratings

### Planned 🚧
- **Zone-based Ratings**: Rate water quality for specific zones/areas
- **Interactive Map**: View water quality ratings across different zones with real MapKit integration
- **Community-driven**: See ratings from other users in your area
- **Personal History**: Track your own ratings over time with data persistence
- **Location-aware**: Automatically detect your current zone

## Tech Stack

- **Platform**: iOS 16.0+
- **Language**: Swift 5.9+
- **UI Framework**: SwiftUI
- **Architecture**: MVVM (Model-View-ViewModel)
- **Navigation**: NavigationStack (iOS 16+)
- **Maps**: MapKit (to be implemented)
- **Location**: CoreLocation (to be implemented)
- **Storage**: SwiftData (to be implemented)
- **Build Tool**: XcodeGen 2.44.1
- **Version Control**: Git + GitHub

## Project Structure

```
Arqua/
├── .claude/
│   └── rules/              # Claude Code development rules
│       ├── arqua-ios.md    # iOS/Swift specific guidelines
│       └── swiftui-reference.md  # SwiftUI reference guide
├── Arqua/
│   ├── App/
│   │   └── ArquaApp.swift  # App entry point
│   ├── Models/
│   │   └── NavigationDestination.swift  # Navigation routing
│   ├── Views/
│   │   ├── ContentView.swift  # Home screen
│   │   ├── Home/
│   │   │   ├── HistoryView.swift      # Rating history
│   │   │   └── ZoneDetailView.swift   # Zone details
│   │   ├── Rating/
│   │   │   └── RatingView.swift       # Water rating interface
│   │   ├── Map/
│   │   │   └── MapView.swift          # Map placeholder
│   │   └── Components/    # Reusable components (empty)
│   ├── ViewModels/        # View models (to be implemented)
│   ├── Services/          # Services (to be implemented)
│   ├── Utilities/         # Utilities (to be implemented)
│   └── Resources/
│       └── Assets.xcassets  # App assets
├── ArquaTests/            # Unit tests
├── project.yml            # XcodeGen configuration
├── .mcp.json             # MCP server configuration
└── README.md             # This file
```

## Getting Started

### Prerequisites

- macOS with Xcode 15.0 or later
- iOS 16.0+ deployment target
- Apple Developer account (for device testing)
- XcodeGen (installed via Homebrew)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Markjaja11/Arqua.git
   cd Arqua
   ```

2. **Generate Xcode project** (if needed)
   ```bash
   xcodegen generate
   ```

3. **Open in Xcode**
   ```bash
   open Arqua.xcodeproj
   ```

4. **Select your development team** in project settings

5. **Build and run** on simulator or device (⌘ + R)

## Core Models (Planned)

### WaterRating
- Zone/location identifier
- Taste rating (1-5)
- Odor rating (1-5)
- Sanitary rating (1-5)
- Timestamp
- User identifier
- Optional notes/comments

### Zone
- Zone identifier
- Geographic coordinates
- Zone name/description
- Aggregate ratings

## Development Roadmap

### Phase 1: Project Setup ✅
- [x] Set up Xcode project with XcodeGen
- [x] Create project structure and folders
- [x] Set up Git repository and push to GitHub
- [x] Configure Claude Code rules and MCP servers
- [x] Add SwiftUI reference documentation

### Phase 2: Basic UI & Navigation ✅
- [x] Create app entry point (ArquaApp.swift)
- [x] Design home screen UI
- [x] Implement NavigationStack navigation system
- [x] Create placeholder views (Rating, Map, History, ZoneDetail)
- [x] Set up navigation routing with NavigationDestination

### Phase 3: Core Features 🚧
- [ ] Design and implement data models (WaterRating, Zone, User)
- [ ] Create rating UI with sliders/pickers for taste, odor, sanitary
- [ ] Implement form validation for ratings
- [ ] Add zone selection functionality

### Phase 4: Data & Persistence 📋
- [ ] Set up SwiftData for local storage
- [ ] Implement CRUD operations for ratings
- [ ] Create ViewModels for business logic
- [ ] Add data synchronization

### Phase 5: Location & Maps 📍
- [ ] Implement location services with CoreLocation
- [ ] Request and handle location permissions
- [ ] Integrate real MapKit map view
- [ ] Display zones on map with annotations
- [ ] Show water quality indicators on map

### Phase 6: Advanced Features 🚀
- [ ] Add networking layer for backend API
- [ ] Implement user authentication
- [ ] Add community ratings aggregation
- [ ] Create user profile and settings
- [ ] Implement search and filter for zones

### Phase 7: Polish & Release 🎯
- [ ] Write comprehensive unit tests
- [ ] Add UI/integration tests
- [ ] Implement accessibility features
- [ ] Optimize performance
- [ ] Add analytics and crash reporting
- [ ] App Store assets and submission

## Development Tools

- **XcodeGen**: Project generation from YAML configuration
- **Claude Code**: AI-powered development assistance
- **MCP Servers**: GitHub integration and documentation access
- **Git**: Version control with GitHub

## MCP Server Configuration

The project uses Model Context Protocol (MCP) servers for enhanced development:
- **GitHub MCP**: Repository management, issues, PRs
- **Fetch MCP**: Access to live documentation and web resources

Configuration in `.mcp.json`

## Contributing

This is a personal project, but suggestions and feedback are welcome!

## License

TBD

## Contact

For questions or feedback about Arqua, please visit the [GitHub repository](https://github.com/Markjaja11/Arqua).
