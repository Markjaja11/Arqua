import Foundation

@MainActor
class RatingViewModel: ObservableObject {
  @Published var selectedZone: Zone?
  @Published var taste: Int = 3
  @Published var odor: Int = 3
  @Published var sanitary: Int = 3
  @Published var comment = ""
  @Published var isSubmitting = false
  @Published var isSubmitted = false
  @Published var errorMessage: String?
  @Published var zones: [Zone] = []

  private let firestoreService = FirestoreService()

  func loadZones() async {
    do {
      zones = try await firestoreService.fetchZones()
    } catch {
      errorMessage = "Failed to load zones: \(error.localizedDescription)"
    }
  }

  func submitRating(userId: String) async {
    guard let zone = selectedZone else {
      errorMessage = "Please select a zone."
      return
    }

    isSubmitting = true
    errorMessage = nil

    let rating = WaterRating(
      userId: userId,
      zoneId: zone.id,
      zoneName: zone.name,
      taste: taste,
      odor: odor,
      sanitary: sanitary,
      comment: comment
    )

    do {
      try await firestoreService.submitRating(rating)
      isSubmitted = true
      resetForm()
    } catch {
      errorMessage = "Failed to submit rating: \(error.localizedDescription)"
    }
    isSubmitting = false
  }

  func resetForm() {
    selectedZone = nil
    taste = 3
    odor = 3
    sanitary = 3
    comment = ""
  }
}
