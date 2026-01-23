# Arqua iOS App Development Rules

## Project Overview
Arqua is an iOS application for users to rate their water quality from different zones in their area. Users can rate water based on taste, odor, and sanitary conditions.

## Swift/SwiftUI Best Practices

### Code Style
- Use Swift naming conventions: camelCase for variables/functions, PascalCase for types
- Prefer `let` over `var` whenever possible for immutability
- Use type inference when the type is obvious
- Keep force unwrapping (`!`) to an absolute minimum - prefer optional binding or nil coalescing
- Use guard statements for early returns to reduce nesting

### SwiftUI Architecture
- Follow MVVM (Model-View-ViewModel) pattern
- Keep Views focused and small - extract subviews when needed
- Use `@State` for view-local state
- Use `@StateObject` for view-owned observable objects
- Use `@ObservedObject` for observable objects owned by parent
- Use `@EnvironmentObject` for shared app-wide state
- Leverage `@Published` properties in ViewModels for reactive updates

### Project Structure
```
Arqua/
├── App/
│   └── ArquaApp.swift
├── Models/
│   ├── WaterRating.swift
│   ├── Zone.swift
│   └── User.swift
├── Views/
│   ├── Home/
│   ├── Rating/
│   ├── Map/
│   └── Components/
├── ViewModels/
│   ├── HomeViewModel.swift
│   ├── RatingViewModel.swift
│   └── MapViewModel.swift
├── Services/
│   ├── LocationService.swift
│   ├── DatabaseService.swift
│   └── NetworkService.swift
├── Utilities/
│   └── Extensions/
└── Resources/
    └── Assets.xcassets
```

### Data Models
- Make models conform to `Codable` for easy JSON serialization
- Use `Identifiable` protocol for models used in Lists and ForEach
- Keep models as structs unless reference semantics are needed
- Separate data models from UI state when appropriate

### UI Development
- Use SF Symbols for icons when possible
- Implement proper accessibility labels and hints
- Support both light and dark mode
- Use semantic colors from asset catalog
- Test on different screen sizes (SE, standard, Pro Max)
- Implement proper keyboard handling for forms

### Location & Maps
- Request location permissions with clear user messaging
- Handle location authorization states properly
- Use MapKit for displaying zone locations
- Implement proper error handling for location services
- Cache location data appropriately

### Rating System
- Implement clear UI for rating taste, odor, and sanitary conditions
- Use consistent rating scale (e.g., 1-5 stars or 1-10)
- Validate ratings before submission
- Provide visual feedback for rating interactions
- Allow users to edit/delete their ratings

### Data Persistence
- Use Core Data or SwiftData for local storage
- Implement proper data migration strategies
- Cache network responses appropriately
- Handle offline mode gracefully

### Networking
- Use async/await for asynchronous operations
- Implement proper error handling with custom Error types
- Add request timeout and retry logic
- Validate API responses before parsing
- Use URL session for network requests

### Performance
- Lazy load images and data when possible
- Implement pagination for large lists
- Optimize map rendering with clustering for many zones
- Use `@MainActor` for UI updates
- Profile with Instruments to identify bottlenecks

### Testing
- Write unit tests for ViewModels and business logic
- Test data models serialization/deserialization
- Test location service behavior
- Use XCTest framework
- Mock network and location services in tests
