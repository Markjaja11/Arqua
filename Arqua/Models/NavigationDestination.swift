import Foundation

enum NavigationDestination: Hashable {
    case rating
    case map
    case history
    case zoneDetail(zoneId: String)
}
