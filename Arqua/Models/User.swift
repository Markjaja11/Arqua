import Foundation

struct ArquaUser: Codable, Identifiable {
  let id: String
  var displayName: String
  var email: String
  var createdAt: Date

  init(id: String, displayName: String, email: String, createdAt: Date = Date()) {
    self.id = id
    self.displayName = displayName
    self.email = email
    self.createdAt = createdAt
  }
}
