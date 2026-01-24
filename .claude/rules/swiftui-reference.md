# SwiftUI Reference Guide

## Common Views

### Text & Labels
```swift
Text("Hello, World!")
    .font(.title)
    .foregroundStyle(.blue)
    .fontWeight(.bold)

Label("Settings", systemImage: "gear")
```

### Buttons
```swift
Button("Tap Me") {
    // Action
}

Button(action: { /* action */ }) {
    Text("Custom Button")
        .padding()
        .background(.blue)
        .foregroundStyle(.white)
        .cornerRadius(8)
}
```

### Images
```swift
// System symbols
Image(systemName: "star.fill")
    .font(.largeTitle)
    .foregroundStyle(.yellow)

// Asset catalog
Image("imageName")
    .resizable()
    .aspectRatio(contentMode: .fit)
    .frame(width: 100, height: 100)
```

## Layout

### VStack, HStack, ZStack
```swift
VStack(alignment: .leading, spacing: 10) {
    Text("Title")
    Text("Subtitle")
}

HStack {
    Image(systemName: "star")
    Text("Rating")
    Spacer()
}

ZStack {
    Color.blue
    Text("Overlay")
}
```

### ScrollView
```swift
ScrollView {
    VStack(spacing: 20) {
        ForEach(items) { item in
            ItemRow(item: item)
        }
    }
}
```

### List
```swift
List {
    ForEach(items) { item in
        Text(item.name)
    }
    .onDelete(perform: deleteItems)
}

List(items) { item in
    NavigationLink(destination: DetailView(item: item)) {
        ItemRow(item: item)
    }
}
```

### LazyVStack/LazyHStack (Performance)
```swift
ScrollView {
    LazyVStack {
        ForEach(items) { item in
            ItemView(item: item)
        }
    }
}
```

## Navigation

### NavigationStack (iOS 16+)
```swift
NavigationStack {
    List(items) { item in
        NavigationLink(value: item) {
            Text(item.name)
        }
    }
    .navigationDestination(for: Item.self) { item in
        DetailView(item: item)
    }
    .navigationTitle("Items")
}
```

### Sheet
```swift
.sheet(isPresented: $showSheet) {
    SheetView()
}

.sheet(item: $selectedItem) { item in
    DetailView(item: item)
}
```

### Alert
```swift
.alert("Title", isPresented: $showAlert) {
    Button("OK", role: .cancel) { }
    Button("Delete", role: .destructive) {
        // Delete action
    }
}
```

## State Management

### @State
```swift
@State private var name: String = ""
@State private var isOn: Bool = false
@State private var count: Int = 0
```

### @Binding
```swift
struct ChildView: View {
    @Binding var text: String

    var body: some View {
        TextField("Enter text", text: $text)
    }
}

// Usage
ChildView(text: $parentText)
```

### @StateObject & @ObservedObject
```swift
// View Model
class ViewModel: ObservableObject {
    @Published var items: [Item] = []
    @Published var isLoading: Bool = false
}

// In View - owner
@StateObject private var viewModel = ViewModel()

// In Child View - observer
@ObservedObject var viewModel: ViewModel
```

### @EnvironmentObject
```swift
// App level
@main
struct App: App {
    @StateObject private var settings = Settings()

    var body: some Scene {
        WindowGroup {
            ContentView()
                .environmentObject(settings)
        }
    }
}

// In any view
@EnvironmentObject var settings: Settings
```

### @Environment
```swift
@Environment(\.dismiss) var dismiss
@Environment(\.colorScheme) var colorScheme

// Usage
Button("Close") {
    dismiss()
}
```

## Forms & Input

### TextField
```swift
TextField("Placeholder", text: $text)
    .textFieldStyle(.roundedBorder)

TextField("Email", text: $email)
    .textInputAutocapitalization(.never)
    .keyboardType(.emailAddress)
```

### SecureField
```swift
SecureField("Password", text: $password)
```

### Toggle
```swift
Toggle("Enable Notifications", isOn: $isEnabled)
```

### Picker
```swift
Picker("Select", selection: $selectedOption) {
    ForEach(options) { option in
        Text(option.name).tag(option.id)
    }
}
.pickerStyle(.menu)
```

### Slider
```swift
Slider(value: $rating, in: 1...5, step: 1)
```

### Form
```swift
Form {
    Section("Personal Info") {
        TextField("Name", text: $name)
        TextField("Email", text: $email)
    }

    Section("Preferences") {
        Toggle("Notifications", isOn: $notifications)
        Picker("Theme", selection: $theme) {
            Text("Light").tag(0)
            Text("Dark").tag(1)
        }
    }
}
```

## Modifiers

### Common Modifiers
```swift
.padding()
.padding(.horizontal, 20)
.frame(width: 100, height: 100)
.frame(maxWidth: .infinity)
.background(.blue)
.cornerRadius(12)
.shadow(radius: 5)
.opacity(0.8)
.offset(x: 0, y: 10)
```

### Conditional Modifiers
```swift
Text("Hello")
    .if(condition) { view in
        view.foregroundStyle(.red)
    }
```

## Gestures

### Tap
```swift
.onTapGesture {
    // Action
}
```

### Long Press
```swift
.onLongPressGesture {
    // Action
}
```

### Swipe & Drag
```swift
.gesture(
    DragGesture()
        .onChanged { value in
            // Handle drag
        }
        .onEnded { value in
            // Handle end
        }
)
```

## Async/Await

### Task
```swift
.task {
    await loadData()
}

.task(id: selectedItem) {
    await loadDetails(for: selectedItem)
}
```

### Refreshable
```swift
List(items) { item in
    ItemRow(item: item)
}
.refreshable {
    await refresh()
}
```

## MapKit Integration

### Map (iOS 17+)
```swift
import MapKit

Map {
    Marker("Location", coordinate: coordinate)
}

Map(initialPosition: .region(region)) {
    ForEach(locations) { location in
        Marker(location.name, coordinate: location.coordinate)
    }
}
```

### Map (iOS 16)
```swift
import MapKit

Map(coordinateRegion: $region, annotationItems: locations) { location in
    MapMarker(coordinate: location.coordinate, tint: .red)
}
```

## Location Services

### Getting User Location
```swift
import CoreLocation

class LocationManager: NSObject, ObservableObject, CLLocationManagerDelegate {
    private let manager = CLLocationManager()
    @Published var location: CLLocation?

    override init() {
        super.init()
        manager.delegate = self
        manager.requestWhenInUseAuthorization()
        manager.startUpdatingLocation()
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        location = locations.first
    }
}
```

## Core Data / SwiftData

### SwiftData Model (iOS 17+)
```swift
import SwiftData

@Model
class Item {
    var name: String
    var timestamp: Date

    init(name: String, timestamp: Date) {
        self.name = name
        self.timestamp = timestamp
    }
}
```

### Query Data
```swift
@Query private var items: [Item]
@Query(sort: \Item.timestamp, order: .reverse) private var items: [Item]
```

### Environment ModelContext
```swift
@Environment(\.modelContext) private var modelContext

// Insert
let item = Item(name: "New", timestamp: Date())
modelContext.insert(item)

// Delete
modelContext.delete(item)

// Save
try? modelContext.save()
```

## Animations

### Basic Animation
```swift
@State private var isExpanded = false

Circle()
    .frame(width: isExpanded ? 200 : 100)
    .animation(.spring(), value: isExpanded)
```

### Transitions
```swift
if showView {
    ContentView()
        .transition(.slide)
}
```

### withAnimation
```swift
withAnimation(.easeInOut(duration: 0.3)) {
    isExpanded.toggle()
}
```

## Common Patterns

### Loading State
```swift
if viewModel.isLoading {
    ProgressView()
} else if let error = viewModel.error {
    ErrorView(error: error)
} else {
    ContentView(data: viewModel.data)
}
```

### Empty State
```swift
if items.isEmpty {
    VStack {
        Image(systemName: "tray")
        Text("No items")
            .foregroundStyle(.secondary)
    }
} else {
    List(items) { item in
        ItemRow(item: item)
    }
}
```

### Search
```swift
@State private var searchText = ""

List {
    ForEach(filteredItems) { item in
        ItemRow(item: item)
    }
}
.searchable(text: $searchText)

var filteredItems: [Item] {
    if searchText.isEmpty {
        return items
    }
    return items.filter { $0.name.contains(searchText) }
}
```

## Accessibility

```swift
Text("Label")
    .accessibilityLabel("Custom label")
    .accessibilityHint("Tap to perform action")
    .accessibilityAddTraits(.isButton)

Image(decorative: "background")  // Marks image as decorative
```

## Preview Macros

```swift
#Preview {
    ContentView()
}

#Preview("Dark Mode") {
    ContentView()
        .preferredColorScheme(.dark)
}

#Preview("With Data") {
    let item = Item(name: "Test")
    return DetailView(item: item)
}
```
