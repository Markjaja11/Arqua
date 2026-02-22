import Foundation
import CoreLocation

struct Zone: Codable, Identifiable, Hashable {
  let id: String
  var name: String
  var city: String
  var latitude: Double
  var longitude: Double
  var averageTaste: Double
  var averageOdor: Double
  var averageSanitary: Double
  var totalRatings: Int

  var coordinate: CLLocationCoordinate2D {
    CLLocationCoordinate2D(latitude: latitude, longitude: longitude)
  }

  var overallRating: Double {
    guard totalRatings > 0 else { return 0 }
    return (averageTaste + averageOdor + averageSanitary) / 3.0
  }

  init(
    id: String,
    name: String,
    city: String,
    latitude: Double,
    longitude: Double,
    averageTaste: Double = 0,
    averageOdor: Double = 0,
    averageSanitary: Double = 0,
    totalRatings: Int = 0
  ) {
    self.id = id
    self.name = name
    self.city = city
    self.latitude = latitude
    self.longitude = longitude
    self.averageTaste = averageTaste
    self.averageOdor = averageOdor
    self.averageSanitary = averageSanitary
    self.totalRatings = totalRatings
  }
}
