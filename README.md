# Arqua

An iOS application for rating water quality from different zones in your area.

## Overview

Arqua empowers users to share and discover water quality information in their community. Users can rate water quality based on three key factors:
- **Taste**: How the water tastes
- **Odor**: Any smell or odor from the water
- **Sanitary**: Overall cleanliness and safety perception

## Features

- **Zone-based Ratings**: Rate water quality for specific zones/areas
- **Interactive Map**: View water quality ratings across different zones
- **Community-driven**: See ratings from other users in your area
- **Personal History**: Track your own ratings over time
- **Location-aware**: Automatically detect your current zone

## Tech Stack

- **Platform**: iOS 16.0+
- **Language**: Swift 5.9+
- **UI Framework**: SwiftUI
- **Architecture**: MVVM (Model-View-ViewModel)
- **Maps**: MapKit
- **Location**: CoreLocation
- **Storage**: Core Data / SwiftData

## Project Structure

```
Arqua/
├── App/                    # App entry point
├── Models/                 # Data models
├── Views/                  # SwiftUI views
│   ├── Home/              # Home screen
│   ├── Rating/            # Rating interface
│   ├── Map/               # Map view
│   └── Components/        # Reusable UI components
├── ViewModels/            # View models for business logic
├── Services/              # Services (networking, location, etc.)
├── Utilities/             # Helper functions and extensions
└── Resources/             # Assets and resources
```

## Getting Started

### Prerequisites

- macOS with Xcode 15.0 or later
- iOS 16.0+ deployment target
- Apple Developer account (for device testing)

### Setup

1. Clone the repository
2. Open `Arqua.xcodeproj` in Xcode
3. Select your development team in project settings
4. Build and run on simulator or device

## Core Models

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

- [ ] Set up Xcode project
- [ ] Design data models
- [ ] Implement location services
- [ ] Create rating UI
- [ ] Build map interface
- [ ] Implement data persistence
- [ ] Add networking layer
- [ ] User authentication
- [ ] Testing and QA
- [ ] App Store submission

## Contributing

This is a personal project, but suggestions and feedback are welcome!

## License

TBD

## Contact

For questions or feedback about Arqua, please contact [your contact info].
