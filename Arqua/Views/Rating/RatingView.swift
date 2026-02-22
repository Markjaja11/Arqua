import SwiftUI

struct RatingView: View {
  @EnvironmentObject private var authService: AuthService
  @StateObject private var viewModel = RatingViewModel()

  var body: some View {
    NavigationStack {
      Form {
        // Zone Selection
        Section("Select Zone") {
          if viewModel.zones.isEmpty {
            Text("No zones available")
              .foregroundStyle(.secondary)
          } else {
            Picker("Zone", selection: $viewModel.selectedZone) {
              Text("Select a zone").tag(nil as Zone?)
              ForEach(viewModel.zones) { zone in
                Text(zone.name).tag(zone as Zone?)
              }
            }
          }
        }

        // Ratings
        Section("Taste Rating") {
          StarRating(rating: $viewModel.taste, label: "How does the water taste?")
        }

        Section("Odor Rating") {
          StarRating(rating: $viewModel.odor, label: "How does the water smell?")
        }

        Section("Sanitary Rating") {
          StarRating(rating: $viewModel.sanitary, label: "How clean is the water?")
        }

        // Comment
        Section("Comment (Optional)") {
          TextField("Share your experience...", text: $viewModel.comment, axis: .vertical)
            .lineLimit(3...6)
        }

        // Submit
        Section {
          Button(action: {
            Task {
              guard let userId = authService.currentUser?.uid else { return }
              await viewModel.submitRating(userId: userId)
            }
          }) {
            HStack {
              Spacer()
              if viewModel.isSubmitting {
                ProgressView()
                  .tint(.white)
              } else {
                Text("Submit Rating")
                  .fontWeight(.semibold)
              }
              Spacer()
            }
          }
          .disabled(viewModel.selectedZone == nil || viewModel.isSubmitting)
          .listRowBackground(
            viewModel.selectedZone != nil ? Color.blue : Color.blue.opacity(0.5)
          )
          .foregroundStyle(.white)
        }

        if let error = viewModel.errorMessage {
          Section {
            Text(error)
              .foregroundStyle(.red)
              .font(.caption)
          }
        }
      }
      .navigationTitle("Rate Water")
      .navigationBarTitleDisplayMode(.large)
      .task {
        await viewModel.loadZones()
      }
      .alert("Rating Submitted!", isPresented: $viewModel.isSubmitted) {
        Button("OK", role: .cancel) { }
      } message: {
        Text("Thank you for rating the water quality.")
      }
    }
  }
}

// MARK: - Star Rating Component

struct StarRating: View {
  @Binding var rating: Int
  let label: String

  var body: some View {
    VStack(alignment: .leading, spacing: 8) {
      Text(label)
        .font(.subheadline)
        .foregroundStyle(.secondary)

      HStack(spacing: 8) {
        ForEach(1...5, id: \.self) { star in
          Image(systemName: star <= rating ? "star.fill" : "star")
            .font(.title2)
            .foregroundStyle(star <= rating ? .yellow : .gray)
            .onTapGesture {
              withAnimation(.easeInOut(duration: 0.15)) {
                rating = star
              }
            }
        }

        Spacer()

        Text("\(rating)/5")
          .font(.subheadline)
          .foregroundStyle(.secondary)
      }
    }
  }
}

#Preview {
  RatingView()
    .environmentObject(AuthService())
}
