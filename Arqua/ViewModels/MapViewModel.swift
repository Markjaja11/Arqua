import Foundation
import MapKit

@MainActor
class MapViewModel: ObservableObject {
  @Published var zones: [Zone] = []
  @Published var region = MKCoordinateRegion(
    center: CLLocationCoordinate2D(latitude: 37.7749, longitude: -122.4194),
    span: MKCoordinateSpan(latitudeDelta: 0.1, longitudeDelta: 0.1)
  )
  @Published var selectedZone: Zone?
  @Published var isLoading = false
  @Published var errorMessage: String?

  private let firestoreService = FirestoreService()

  func loadZones() async {
    isLoading = true
    errorMessage = nil
    do {
      zones = try await firestoreService.fetchZones()
      if let first = zones.first {
        region = MKCoordinateRegion(
          center: first.coordinate,
          span: MKCoordinateSpan(latitudeDelta: 0.05, longitudeDelta: 0.05)
        )
      }
    } catch {
      errorMessage = "Failed to load zones: \(error.localizedDescription)"
    }
    isLoading = false
  }
}
