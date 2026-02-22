import Foundation

@MainActor
class HomeViewModel: ObservableObject {
  @Published var zones: [Zone] = []
  @Published var isLoading = false
  @Published var errorMessage: String?

  private let firestoreService = FirestoreService()

  func loadZones() async {
    isLoading = true
    errorMessage = nil
    do {
      zones = try await firestoreService.fetchZones()
    } catch {
      errorMessage = "Failed to load zones: \(error.localizedDescription)"
    }
    isLoading = false
  }
}
