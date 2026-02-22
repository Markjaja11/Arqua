import SwiftUI

struct HistoryView: View {
  @EnvironmentObject private var authService: AuthService
  @StateObject private var viewModel = HistoryViewModel()

  var body: some View {
    Group {
      if viewModel.isLoading {
        ProgressView("Loading your ratings...")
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
            Task {
              guard let userId = authService.currentUser?.uid else { return }
              await viewModel.loadRatings(userId: userId)
            }
          }
        }
        .padding()
      } else if viewModel.ratings.isEmpty {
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
      } else {
        List(viewModel.ratings) { rating in
          RatingHistoryRow(rating: rating)
        }
      }
    }
    .navigationTitle("My Ratings")
    .navigationBarTitleDisplayMode(.inline)
    .task {
      guard let userId = authService.currentUser?.uid else { return }
      await viewModel.loadRatings(userId: userId)
    }
    .refreshable {
      guard let userId = authService.currentUser?.uid else { return }
      await viewModel.loadRatings(userId: userId)
    }
  }
}

// MARK: - Rating History Row

struct RatingHistoryRow: View {
  let rating: WaterRating

  var body: some View {
    VStack(alignment: .leading, spacing: 8) {
      HStack {
        Text(rating.zoneName)
          .font(.headline)

        Spacer()

        HStack(spacing: 4) {
          Image(systemName: "star.fill")
            .foregroundStyle(.yellow)
          Text(String(format: "%.1f", rating.overallRating))
        }
        .font(.subheadline)
      }

      HStack(spacing: 12) {
        Label("\(rating.taste)/5", systemImage: "mouth")
        Label("\(rating.odor)/5", systemImage: "wind")
        Label("\(rating.sanitary)/5", systemImage: "hands.sparkles")
      }
      .font(.caption)
      .foregroundStyle(.secondary)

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
    .padding(.vertical, 4)
  }
}

#Preview {
  NavigationStack {
    HistoryView()
      .environmentObject(AuthService())
  }
}
