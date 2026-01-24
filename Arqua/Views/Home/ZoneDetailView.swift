import SwiftUI

struct ZoneDetailView: View {
    let zoneId: String

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 20) {
                // Zone Header
                VStack(alignment: .leading, spacing: 8) {
                    Text("Zone: \(zoneId)")
                        .font(.title)
                        .fontWeight(.bold)

                    HStack {
                        Image(systemName: "location.fill")
                        Text("San Francisco, CA")
                    }
                    .font(.subheadline)
                    .foregroundStyle(.secondary)
                }

                Divider()

                // Average Ratings
                VStack(alignment: .leading, spacing: 12) {
                    Text("Average Ratings")
                        .font(.headline)

                    HStack {
                        RatingRow(title: "Taste", rating: 4.2)
                        Spacer()
                        RatingRow(title: "Odor", rating: 4.5)
                        Spacer()
                        RatingRow(title: "Sanitary", rating: 4.8)
                    }
                }

                Divider()

                // Recent Ratings
                VStack(alignment: .leading, spacing: 12) {
                    Text("Recent Ratings")
                        .font(.headline)

                    ForEach(0..<3) { index in
                        HStack {
                            VStack(alignment: .leading) {
                                Text("User \(index + 1)")
                                    .font(.subheadline)
                                Text("2 days ago")
                                    .font(.caption)
                                    .foregroundStyle(.secondary)
                            }

                            Spacer()

                            Text("⭐️ 4.5")
                                .font(.subheadline)
                        }
                        .padding()
                        .background(Color.gray.opacity(0.1))
                        .cornerRadius(8)
                    }
                }
            }
            .padding()
        }
        .navigationTitle("Zone Details")
        .navigationBarTitleDisplayMode(.inline)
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
