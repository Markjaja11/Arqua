import SwiftUI

struct ZoneDetailView: View {
  let zoneId: String
  @State private var zone: Zone?
  @State private var ratings: [WaterRating] = []
  @State private var isLoading = true
  @State private var errorMessage: String?

  private let firestoreService = FirestoreService()

  var body: some View {
    ScrollView {
      if isLoading {
        ProgressView("Loading zone details...")
          .padding(.top, 60)
      } else if let error = errorMessage {
        VStack(spacing: 12) {
          Image(systemName: "exclamationmark.triangle")
            .font(.system(size: 40))
            .foregroundStyle(.orange)
          Text(error)
            .font(.subheadline)
            .foregroundStyle(.secondary)
        }
        .padding(.top, 60)
      } else if let zone {
        VStack(alignment: .leading, spacing: 20) {
          // Zone Header
          VStack(alignment: .leading, spacing: 8) {
            Text(zone.name)
              .font(.title)
              .fontWeight(.bold)

            HStack {
              Image(systemName: "location.fill")
              Text(zone.city)
            }
            .font(.subheadline)
            .foregroundStyle(.secondary)
          }

          Divider()

          // Average Ratings
          if zone.totalRatings > 0 {
            VStack(alignment: .leading, spacing: 12) {
              Text("Average Ratings")
                .font(.headline)

              HStack {
                RatingRow(title: "Taste", rating: zone.averageTaste)
                Spacer()
                RatingRow(title: "Odor", rating: zone.averageOdor)
                Spacer()
                RatingRow(title: "Sanitary", rating: zone.averageSanitary)
              }

              Text("\(zone.totalRatings) total ratings")
                .font(.caption)
                .foregroundStyle(.secondary)
            }
          } else {
            Text("No ratings yet for this zone.")
              .foregroundStyle(.secondary)
          }

          Divider()

          // Recent Ratings
          VStack(alignment: .leading, spacing: 12) {
            Text("Recent Ratings")
              .font(.headline)

            if ratings.isEmpty {
              Text("No ratings to show.")
                .font(.subheadline)
                .foregroundStyle(.secondary)
            } else {
              ForEach(ratings) { rating in
                HStack {
                  VStack(alignment: .leading) {
                    HStack(spacing: 8) {
                      Label("\(rating.taste)", systemImage: "mouth")
                      Label("\(rating.odor)", systemImage: "wind")
                      Label("\(rating.sanitary)", systemImage: "hands.sparkles")
                    }
                    .font(.caption)

                    if !rating.comment.isEmpty {
                      Text(rating.comment)
                        .font(.caption)
                        .foregroundStyle(.secondary)
                        .lineLimit(2)
                    }

                    Text(rating.createdAt, style: .relative)
                      .font(.caption2)
                      .foregroundStyle(.tertiary)
                  }

                  Spacer()

                  HStack(spacing: 2) {
                    Image(systemName: "star.fill")
                      .foregroundStyle(.yellow)
                    Text(String(format: "%.1f", rating.overallRating))
                      .fontWeight(.semibold)
                  }
                  .font(.subheadline)
                }
                .padding()
                .background(Color(.secondarySystemBackground))
                .cornerRadius(8)
              }
            }
          }
        }
        .padding()
      }
    }
    .navigationTitle("Zone Details")
    .navigationBarTitleDisplayMode(.inline)
    .task {
      await loadData()
    }
  }

  private func loadData() async {
    isLoading = true
    do {
      zone = try await firestoreService.fetchZone(id: zoneId)
      ratings = try await firestoreService.fetchRatings(forZone: zoneId)
    } catch {
      errorMessage = "Failed to load zone: \(error.localizedDescription)"
    }
    isLoading = false
  }
}

struct RatingRow: View {
  let title: String
  let rating: Double

  var body: some View {
    VStack(spacing: 4) {
      Text(title)
        .font(.caption)
        .foregroundStyle(.secondary)

      HStack(spacing: 2) {
        Image(systemName: "star.fill")
          .font(.caption)
          .foregroundStyle(.yellow)
        Text(String(format: "%.1f", rating))
          .font(.subheadline)
          .fontWeight(.semibold)
      }
    }
  }
}

#Preview {
  NavigationStack {
    ZoneDetailView(zoneId: "SF-001")
  }
}
