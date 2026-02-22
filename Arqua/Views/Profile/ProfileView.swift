import SwiftUI

struct ProfileView: View {
  @EnvironmentObject private var authService: AuthService

  var body: some View {
    NavigationStack {
      List {
        // User Info Section
        Section {
          HStack(spacing: 16) {
            Image(systemName: "person.circle.fill")
              .font(.system(size: 50))
              .foregroundStyle(.blue)

            VStack(alignment: .leading, spacing: 4) {
              Text(authService.currentUser?.displayName ?? "User")
                .font(.headline)
              Text(authService.currentUser?.email ?? "")
                .font(.subheadline)
                .foregroundStyle(.secondary)
            }
          }
          .padding(.vertical, 8)
        }

        // App Info
        Section("About") {
          HStack {
            Label("Version", systemImage: "info.circle")
            Spacer()
            Text("1.0.0")
              .foregroundStyle(.secondary)
          }
        }

        // Sign Out
        Section {
          Button(role: .destructive) {
            authService.signOut()
          } label: {
            HStack {
              Spacer()
              Text("Sign Out")
                .fontWeight(.semibold)
              Spacer()
            }
          }
        }
      }
      .navigationTitle("Profile")
      .navigationBarTitleDisplayMode(.large)
    }
  }
}

#Preview {
  ProfileView()
    .environmentObject(AuthService())
}
