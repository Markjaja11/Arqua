import SwiftUI
import MapKit

struct MapView: View {
  @StateObject private var viewModel = MapViewModel()

  var body: some View {
    ZStack {
      Map(coordinateRegion: $viewModel.region, annotationItems: viewModel.zones) { zone in
        MapAnnotation(coordinate: zone.coordinate) {
          ZoneMarker(zone: zone, isSelected: viewModel.selectedZone?.id == zone.id)
            .onTapGesture {
              withAnimation {
                viewModel.selectedZone = zone
              }
            }
        }
      }
      .ignoresSafeArea(edges: .top)

      VStack {
        Spacer()

        if let zone = viewModel.selectedZone {
          ZonePopup(zone: zone) {
            withAnimation {
              viewModel.selectedZone = nil
            }
          }
          .padding()
          .transition(.move(edge: .bottom).combined(with: .opacity))
        }
      }

      if viewModel.isLoading {
        VStack {
          ProgressView("Loading zones...")
            .padding()
            .background(.ultraThinMaterial)
            .cornerRadius(12)
        }
      }
    }
    .navigationTitle("Map")
    .navigationBarTitleDisplayMode(.inline)
    .task {
      await viewModel.loadZones()
    }
  }
}

// MARK: - Zone Marker

struct ZoneMarker: View {
  let zone: Zone
  let isSelected: Bool

  var body: some View {
    VStack(spacing: 0) {
      Image(systemName: "drop.fill")
        .font(.title2)
        .foregroundStyle(markerColor)
        .padding(8)
        .background(Circle().fill(.white).shadow(radius: 2))
        .scaleEffect(isSelected ? 1.3 : 1.0)

      Image(systemName: "triangle.fill")
        .font(.caption2)
        .foregroundStyle(.white)
        .rotationEffect(.degrees(180))
        .offset(y: -3)
    }
  }

  private var markerColor: Color {
    let rating = zone.overallRating
    if rating >= 4 { return .green }
    if rating >= 3 { return .orange }
    if rating > 0 { return .red }
    return .blue
  }
}

// MARK: - Zone Popup

struct ZonePopup: View {
  let zone: Zone
  let onDismiss: () -> Void

  var body: some View {
    VStack(alignment: .leading, spacing: 12) {
      HStack {
        VStack(alignment: .leading, spacing: 4) {
          Text(zone.name)
            .font(.headline)
          Text(zone.city)
            .font(.subheadline)
            .foregroundStyle(.secondary)
        }

        Spacer()

        Button(action: onDismiss) {
          Image(systemName: "xmark.circle.fill")
            .font(.title3)
            .foregroundStyle(.secondary)
        }
      }

      if zone.totalRatings > 0 {
        HStack(spacing: 16) {
          RatingPill(label: "Taste", value: zone.averageTaste)
          RatingPill(label: "Odor", value: zone.averageOdor)
          RatingPill(label: "Sanitary", value: zone.averageSanitary)
        }

        Text("\(zone.totalRatings) total ratings")
          .font(.caption)
          .foregroundStyle(.secondary)
      } else {
        Text("No ratings yet")
          .font(.subheadline)
          .foregroundStyle(.secondary)
      }
    }
    .padding()
    .background(.regularMaterial)
    .cornerRadius(16)
    .shadow(radius: 8)
  }
}

struct RatingPill: View {
  let label: String
  let value: Double

  var body: some View {
    VStack(spacing: 2) {
      Text(label)
        .font(.caption2)
        .foregroundStyle(.secondary)
      HStack(spacing: 2) {
        Image(systemName: "star.fill")
          .font(.caption2)
          .foregroundStyle(.yellow)
        Text(String(format: "%.1f", value))
          .font(.caption)
          .fontWeight(.semibold)
      }
    }
    .padding(.horizontal, 10)
    .padding(.vertical, 6)
    .background(Color(.tertiarySystemBackground))
    .cornerRadius(8)
  }
}

#Preview {
  NavigationStack {
    MapView()
  }
}
