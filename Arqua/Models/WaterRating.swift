import Foundation

struct WaterRating: Codable, Identifiable {
  let id: String
  let userId: String
  let zoneId: String
  let zoneName: String
  var taste: Int
  var odor: Int
  var sanitary: Int
  var comment: String
  let createdAt: Date

  var overallRating: Double {
    Double(taste + odor + sanitary) / 3.0
  }

  init(
    id: String = UUID().uuidString,
    userId: String,
    zoneId: String,
    zoneName: String,
    taste: Int,
    odor: Int,
    sanitary: Int,
    comment: String = "",
    createdAt: Date = Date()
  ) {
    self.id = id
    self.userId = userId
    self.zoneId = zoneId
    self.zoneName = zoneName
    self.taste = taste
    self.odor = odor
    self.sanitary = sanitary
    self.comment = comment
    self.createdAt = createdAt
  }
}
