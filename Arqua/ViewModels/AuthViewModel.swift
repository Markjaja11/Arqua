import Foundation

@MainActor
class AuthViewModel: ObservableObject {
  @Published var email = ""
  @Published var password = ""
  @Published var displayName = ""
  @Published var isSignUp = false
  @Published var isLoading = false
  @Published var errorMessage: String?

  private let authService: AuthService

  init(authService: AuthService) {
    self.authService = authService
  }

  var isFormValid: Bool {
    if isSignUp {
      return !email.isEmpty && !password.isEmpty && !displayName.isEmpty && password.count >= 6
    }
    return !email.isEmpty && !password.isEmpty
  }

  func signIn() async {
    guard isFormValid else {
      errorMessage = "Please fill in all fields."
      return
    }
    isLoading = true
    errorMessage = nil
    await authService.signIn(email: email, password: password)
    if let error = authService.errorMessage {
      errorMessage = error
    }
    isLoading = false
  }

  func signUp() async {
    guard isFormValid else {
      errorMessage = "Please fill in all fields. Password must be at least 6 characters."
      return
    }
    isLoading = true
    errorMessage = nil
    await authService.signUp(email: email, password: password, displayName: displayName)
    if let error = authService.errorMessage {
      errorMessage = error
    }
    isLoading = false
  }

  func clearForm() {
    email = ""
    password = ""
    displayName = ""
    errorMessage = nil
  }
}
