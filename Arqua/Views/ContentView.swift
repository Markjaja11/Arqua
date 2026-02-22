import SwiftUI

struct ContentView: View {
  @EnvironmentObject private var authService: AuthService

  var body: some View {
    TabView {
      HomeTab()
        .environmentObject(authService)
        .tabItem {
          Label("Home", systemImage: "house.fill")
        }

      MapTab()
        .tabItem {
          Label("Map", systemImage: "map.fill")
        }

      RatingView()
        .environmentObject(authService)
        .tabItem {
          Label("Rate", systemImage: "star.fill")
        }

      HistoryTab()
        .environmentObject(authService)
        .tabItem {
          Label("History", systemImage: "clock.fill")
        }

      ProfileView()
        .environmentObject(authService)
        .tabItem {
          Label("Profile", systemImage: "person.fill")
        }
    }
  }
}

// MARK: - Home Tab

struct HomeTab: View {
  @EnvironmentObject private var authService: AuthService
  @StateObject private var viewModel = HomeViewModel()

  var body: some View {
    NavigationStack {
      ScrollView {
        VStack(spacing: 20) {
          // Welcome Header
          VStack(spacing: 8) {
            Image(systemName: "drop.fill")
              .font(.system(size: 50))
              .foregroundStyle(.blue)

            Text("Welcome, \(authService.currentUser?.displayName ?? "User")")
              .font(.title2)
              .fontWeight(.bold)

            Text("Rate water quality in your area")
              .font(.subheadline)
              .foregroundStyle(.secondary)
          }
          .padding(.top, 20)

          // Zones List
          if viewModel.isLoading {
            ProgressView("Loading zones...")
              .padding(.top, 40)
          } else if let error = viewModel.errorMessage {
            VStack(spacing: 12) {
              Image(systemName: "exclamationmark.triangle")
                .font(.system(size: 40))
                .foregroundStyle(.orange)
              Text(error)
                .font(.subheadline)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)
              Button("Retry") {
                Task { await viewModel.loadZones() }
              }
            }
            .padding(.top, 40)
          } else if viewModel.zones.isEmpty {
            VStack(spacing: 12) {
              Image(systemName: "drop.triangle")
                .font(.system(size: 40))
                .foregroundStyle(.gray)
              Text("No zones available yet")
                .font(.subheadline)
                .foregroundStyle(.secondary)
            }
            .padding(.top, 40)
          } else {
            LazyVStack(spacing: 12) {
              ForEach(viewModel.zones) { zone in
                NavigationLink(value: zone) {
                  ZoneCard(zone: zone)
                }
                .buttonStyle(.plain)
              }
            }
            .padding(.horizontal)
          }
        }
      }
      .navigationTitle("Home")
      .navigationBarTitleDisplayMode(.large)
      .navigationDestination(for: Zone.self) { zone in
        ZoneDetailView(zoneId: zone.id)
      }
      .task {
        await viewModel.loadZones()
      }
      .refreshable {
        await viewModel.loadZones()
      }
    }
  }
}

// MARK: - Zone Card

struct ZoneCard: View {
  let zone: Zone

  var body: some View {
    VStack(alignment: .leading, spacing: 8) {
      HStack {
        VStack(alignment: .leading, spacing: 4) {
          Text(zone.name)
            .font(.headline)
          HStack(spacing: 4) {
            Image(systemName: "location.fill")
              .font(.caption)
            Text(zone.city)
              .font(.caption)
          }
          .foregroundStyle(.secondary)
        }

        Spacer()

        if zone.totalRatings > 0 {
          VStack(alignment: .trailing, spacing: 2) {
            HStack(spacing: 4) {
              Image(systemName: "star.fill")
                .foregroundStyle(.yellow)
              Text(String(format: "%.1f", zone.overallRating))
                .fontWeight(.semibold)
            }
            Text("\(zone.totalRatings) ratings")
              .font(.caption2)
              .foregroundStyle(.secondary)
          }
        } else {
          Text("No ratings")
            .font(.caption)
            .foregroundStyle(.secondary)
        }
      }

      if zone.totalRatings > 0 {
        HStack(spacing: 16) {
          MiniRating(label: "Taste", value: zone.averageTaste)
          MiniRating(label: "Odor", value: zone.averageOdor)
          MiniRating(label: "Sanitary", value: zone.averageSanitary)
        }
      }
    }
    .padding()
    .background(Color(.secondarySystemBackground))
    .cornerRadius(12)
  }
}

struct MiniRating: View {
  let label: String
  let value: Double

  var body: some View {
    VStack(spacing: 2) {
      Text(label)
        .font(.caption2)
        .foregroundStyle(.secondary)
      Text(String(format: "%.1f", value))
        .font(.caption)
        .fontWeight(.semibold)
    }
  }
}

// MARK: - Map Tab Wrapper

struct MapTab: View {
  var body: some View {
    NavigationStack {
      MapView()
    }
  }
}

// MARK: - History Tab Wrapper

struct HistoryTab: View {
  @EnvironmentObject private var authService: AuthService

  var body: some View {
    NavigationStack {
      HistoryView()
        .environmentObject(authService)
    }
  }
}

#Preview {
  ContentView()
    .environmentObject(AuthService())
}
