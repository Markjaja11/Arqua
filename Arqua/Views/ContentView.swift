import SwiftUI

struct ContentView: View {
    @State private var navigationPath = NavigationPath()

    var body: some View {
        NavigationStack(path: $navigationPath) {
            VStack(spacing: 20) {
                Image(systemName: "drop.fill")
                    .font(.system(size: 80))
                    .foregroundStyle(.blue)

                Text("Arqua")
                    .font(.largeTitle)
                    .fontWeight(.bold)

                Text("Rate water quality in your area")
                    .font(.subheadline)
                    .foregroundStyle(.secondary)

                Spacer()
                    .frame(height: 40)

                // Navigation Buttons
                VStack(spacing: 16) {
                    // Programmatic navigation with button
                    Button(action: {
                        navigationPath.append(NavigationDestination.rating)
                    }) {
                        HStack {
                            Image(systemName: "star.fill")
                            Text("Rate Water Quality")
                        }
                        .font(.headline)
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(.blue)
                        .cornerRadius(12)
                    }

                    // Alternative: NavigationLink
                    NavigationLink(value: NavigationDestination.map) {
                        HStack {
                            Image(systemName: "map.fill")
                            Text("View Map")
                        }
                        .font(.headline)
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(.green)
                        .cornerRadius(12)
                    }

                    NavigationLink(value: NavigationDestination.history) {
                        HStack {
                            Image(systemName: "clock.fill")
                            Text("My Ratings")
                        }
                        .font(.headline)
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(.orange)
                        .cornerRadius(12)
                    }
                }
                .padding(.horizontal, 40)

                Spacer()
            }
            .padding()
            .navigationTitle("Home")
            .navigationBarTitleDisplayMode(.large)
            // Define navigation destinations
            .navigationDestination(for: NavigationDestination.self) { destination in
                switch destination {
                case .rating:
                    RatingView()
                case .map:
                    MapView()
                case .history:
                    HistoryView()
                case .zoneDetail(let zoneId):
                    ZoneDetailView(zoneId: zoneId)
                }
            }
        }
    }
}

#Preview {
    ContentView()
}
