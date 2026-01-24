import SwiftUI

struct HistoryView: View {
    var body: some View {
        List {
            // Placeholder data
            ForEach(0..<5) { index in
                VStack(alignment: .leading, spacing: 8) {
                    HStack {
                        Text("Zone \(index + 1)")
                            .font(.headline)

                        Spacer()

                        Text("⭐️ 4.5")
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                    }

                    Text("Rated 2 days ago")
                        .font(.caption)
                        .foregroundStyle(.secondary)
                }
                .padding(.vertical, 4)
            }
        }
        .navigationTitle("My Ratings")
        .navigationBarTitleDisplayMode(.inline)
        .overlay {
            // Empty state (when there are no ratings)
            if false {
                VStack(spacing: 16) {
                    Image(systemName: "clock")
                        .font(.system(size: 60))
                        .foregroundStyle(.gray)

                    Text("No Ratings Yet")
                        .font(.title3)
                        .fontWeight(.semibold)

                    Text("Start rating water quality in your area")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                }
            }
        }
    }
}

#Preview {
    NavigationStack {
        HistoryView()
    }
}
