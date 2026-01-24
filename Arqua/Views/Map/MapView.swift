import SwiftUI
import MapKit

struct MapView: View {
    var body: some View {
        VStack(spacing: 20) {
            // Placeholder map area
            ZStack {
                Rectangle()
                    .fill(Color.blue.opacity(0.1))

                VStack(spacing: 12) {
                    Image(systemName: "map.fill")
                        .font(.system(size: 60))
                        .foregroundStyle(.blue)

                    Text("Map View")
                        .font(.title2)
                        .fontWeight(.semibold)

                    Text("Water quality zones will appear here")
                        .font(.subheadline)
                        .foregroundStyle(.secondary)
                        .multilineTextAlignment(.center)
                }
                .padding()
            }
            .frame(maxHeight: .infinity)

            // Info section
            VStack(alignment: .leading, spacing: 8) {
                Text("Water Quality Map")
                    .font(.headline)

                Text("View water quality ratings from different zones in your area")
                    .font(.caption)
                    .foregroundStyle(.secondary)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding()
            .background(Color(.systemBackground))
        }
        .navigationTitle("Map")
        .navigationBarTitleDisplayMode(.inline)
    }
}

#Preview {
    NavigationStack {
        MapView()
    }
}
