import SwiftUI
import FirebaseCore

class AppDelegate: NSObject, UIApplicationDelegate {
  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    FirebaseApp.configure()
    return true
  }
}

@main
struct ArquaApp: App {
  @UIApplicationDelegateAdaptor(AppDelegate.self) var delegate
  @StateObject private var authService = AuthService()

  var body: some Scene {
    WindowGroup {
      Group {
        if authService.isLoading {
          SplashView()
        } else if authService.isAuthenticated {
          ContentView()
            .environmentObject(authService)
        } else {
          LoginView(authService: authService)
            .environmentObject(authService)
        }
      }
    }
  }
}

struct SplashView: View {
  var body: some View {
    VStack(spacing: 16) {
      Image(systemName: "drop.fill")
        .font(.system(size: 80))
        .foregroundStyle(.blue)

      Text("Arqua")
        .font(.largeTitle)
        .fontWeight(.bold)

      ProgressView()
    }
  }
}
