import Foundation

@MainActor
class HistoryViewModel: ObservableObject {
  @Published var ratings: [WaterRating] = []
  @Published var isLoading = false
  @Published var errorMessage: String?

  private let firestoreService = FirestoreService()

  func loadRatings(userId: String) async {
    isLoading = true
    errorMessage = nil
    do {
      ratings = try await firestoreService.fetchRatings(forUser: userId)
    } catch {
      errorMessage = "Failed to load ratings: \(error.localizedDescription)"
    }
    isLoading = false
  }
}
