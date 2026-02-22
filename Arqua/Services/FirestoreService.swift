import Foundation
import FirebaseFirestore

class FirestoreService {
  private let db = Firestore.firestore()

  // MARK: - Zones

  func fetchZones() async throws -> [Zone] {
    let snapshot = try await db.collection("zones").getDocuments()
    return snapshot.documents.compactMap { doc in
      let data = doc.data()
      return Zone(
        id: doc.documentID,
        name: data["name"] as? String ?? "",
        city: data["city"] as? String ?? "",
        latitude: data["latitude"] as? Double ?? 0,
        longitude: data["longitude"] as? Double ?? 0,
        averageTaste: data["averageTaste"] as? Double ?? 0,
        averageOdor: data["averageOdor"] as? Double ?? 0,
        averageSanitary: data["averageSanitary"] as? Double ?? 0,
        totalRatings: data["totalRatings"] as? Int ?? 0
      )
    }
  }

  func fetchZone(id: String) async throws -> Zone? {
    let doc = try await db.collection("zones").document(id).getDocument()
    guard let data = doc.data() else { return nil }
    return Zone(
      id: doc.documentID,
      name: data["name"] as? String ?? "",
      city: data["city"] as? String ?? "",
      latitude: data["latitude"] as? Double ?? 0,
      longitude: data["longitude"] as? Double ?? 0,
      averageTaste: data["averageTaste"] as? Double ?? 0,
      averageOdor: data["averageOdor"] as? Double ?? 0,
      averageSanitary: data["averageSanitary"] as? Double ?? 0,
      totalRatings: data["totalRatings"] as? Int ?? 0
    )
  }

  // MARK: - Ratings

  func submitRating(_ rating: WaterRating) async throws {
    let data: [String: Any] = [
      "userId": rating.userId,
      "zoneId": rating.zoneId,
      "zoneName": rating.zoneName,
      "taste": rating.taste,
      "odor": rating.odor,
      "sanitary": rating.sanitary,
      "comment": rating.comment,
      "createdAt": Timestamp(date: rating.createdAt),
    ]
    try await db.collection("ratings").document(rating.id).setData(data)
    try await updateZoneAverages(zoneId: rating.zoneId)
  }

  func fetchRatings(forZone zoneId: String) async throws -> [WaterRating] {
    let snapshot = try await db.collection("ratings")
      .whereField("zoneId", isEqualTo: zoneId)
      .order(by: "createdAt", descending: true)
      .getDocuments()
    return parseRatings(from: snapshot)
  }

  func fetchRatings(forUser userId: String) async throws -> [WaterRating] {
    let snapshot = try await db.collection("ratings")
      .whereField("userId", isEqualTo: userId)
      .order(by: "createdAt", descending: true)
      .getDocuments()
    return parseRatings(from: snapshot)
  }

  private func parseRatings(from snapshot: QuerySnapshot) -> [WaterRating] {
    snapshot.documents.compactMap { doc in
      let data = doc.data()
      let timestamp = data["createdAt"] as? Timestamp
      return WaterRating(
        id: doc.documentID,
        userId: data["userId"] as? String ?? "",
        zoneId: data["zoneId"] as? String ?? "",
        zoneName: data["zoneName"] as? String ?? "",
        taste: data["taste"] as? Int ?? 0,
        odor: data["odor"] as? Int ?? 0,
        sanitary: data["sanitary"] as? Int ?? 0,
        comment: data["comment"] as? String ?? "",
        createdAt: timestamp?.dateValue() ?? Date()
      )
    }
  }

  private func updateZoneAverages(zoneId: String) async throws {
    let ratings = try await fetchRatings(forZone: zoneId)
    guard !ratings.isEmpty else { return }

    let count = ratings.count
    let avgTaste = Double(ratings.reduce(0) { $0 + $1.taste }) / Double(count)
    let avgOdor = Double(ratings.reduce(0) { $0 + $1.odor }) / Double(count)
    let avgSanitary = Double(ratings.reduce(0) { $0 + $1.sanitary }) / Double(count)

    try await db.collection("zones").document(zoneId).updateData([
      "averageTaste": avgTaste,
      "averageOdor": avgOdor,
      "averageSanitary": avgSanitary,
      "totalRatings": count,
    ])
  }
}
