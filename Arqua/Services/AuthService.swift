import Foundation
import FirebaseAuth

@MainActor
class AuthService: ObservableObject {
  @Published var currentUser: FirebaseAuth.User?
  @Published var isAuthenticated = false
  @Published var isLoading = true
  @Published var errorMessage: String?

  private var authStateListener: AuthStateDidChangeListenerHandle?

  init() {
    listenToAuthState()
  }

  deinit {
    if let listener = authStateListener {
      Auth.auth().removeStateDidChangeListener(listener)
    }
  }

  private func listenToAuthState() {
    authStateListener = Auth.auth().addStateDidChangeListener { [weak self] _, user in
      Task { @MainActor in
        self?.currentUser = user
        self?.isAuthenticated = user != nil
        self?.isLoading = false
      }
    }
  }

  func signIn(email: String, password: String) async {
    errorMessage = nil
    isLoading = true
    do {
      let result = try await Auth.auth().signIn(withEmail: email, password: password)
      currentUser = result.user
      isAuthenticated = true
    } catch {
      errorMessage = error.localizedDescription
    }
    isLoading = false
  }

  func signUp(email: String, password: String, displayName: String) async {
    errorMessage = nil
    isLoading = true
    do {
      let result = try await Auth.auth().createUser(withEmail: email, password: password)
      let changeRequest = result.user.createProfileChangeRequest()
      changeRequest.displayName = displayName
      try await changeRequest.commitChanges()
      currentUser = Auth.auth().currentUser
      isAuthenticated = true
    } catch {
      errorMessage = error.localizedDescription
    }
    isLoading = false
  }

  func signOut() {
    do {
      try Auth.auth().signOut()
      currentUser = nil
      isAuthenticated = false
    } catch {
      errorMessage = error.localizedDescription
    }
  }
}
