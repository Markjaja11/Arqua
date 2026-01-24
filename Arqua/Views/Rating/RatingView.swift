import SwiftUI

struct RatingView: View {
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        VStack(spacing: 20) {
            Image(systemName: "star.circle.fill")
                .font(.system(size: 60))
                .foregroundStyle(.blue)

            Text("Rate Water Quality")
                .font(.title)
                .fontWeight(.bold)

            Text("Select your zone and rate the water quality")
                .font(.subheadline)
                .foregroundStyle(.secondary)
                .multilineTextAlignment(.center)

            Spacer()

            // Placeholder for rating form
            Text("Rating form will go here")
                .foregroundStyle(.secondary)
                .padding()
                .background(Color.gray.opacity(0.1))
                .cornerRadius(8)

            Spacer()
        }
        .padding()
        .navigationTitle("Rate Water")
        .navigationBarTitleDisplayMode(.inline)
    }
}

#Preview {
    NavigationStack {
        RatingView()
    }
}
