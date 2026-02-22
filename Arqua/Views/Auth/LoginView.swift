import SwiftUI

struct LoginView: View {
  @EnvironmentObject private var authService: AuthService
  @StateObject private var viewModel: AuthViewModel

  init(authService: AuthService) {
    _viewModel = StateObject(wrappedValue: AuthViewModel(authService: authService))
  }

  var body: some View {
    NavigationStack {
      ScrollView {
        VStack(spacing: 32) {
          // Logo
          VStack(spacing: 12) {
            Image(systemName: "drop.fill")
              .font(.system(size: 80))
              .foregroundStyle(.blue)

            Text("Arqua")
              .font(.largeTitle)
              .fontWeight(.bold)

            Text("Rate water quality in your area")
              .font(.subheadline)
              .foregroundStyle(.secondary)
          }
          .padding(.top, 60)

          // Form
          VStack(spacing: 16) {
            if viewModel.isSignUp {
              TextField("Display Name", text: $viewModel.displayName)
                .textFieldStyle(.roundedBorder)
                .textContentType(.name)
                .autocorrectionDisabled()
            }

            TextField("Email", text: $viewModel.email)
              .textFieldStyle(.roundedBorder)
              .textContentType(.emailAddress)
              .textInputAutocapitalization(.never)
              .keyboardType(.emailAddress)
              .autocorrectionDisabled()

            SecureField("Password", text: $viewModel.password)
              .textFieldStyle(.roundedBorder)
              .textContentType(viewModel.isSignUp ? .newPassword : .password)

            if let error = viewModel.errorMessage {
              Text(error)
                .font(.caption)
                .foregroundStyle(.red)
                .multilineTextAlignment(.center)
            }

            Button(action: {
              Task {
                if viewModel.isSignUp {
                  await viewModel.signUp()
                } else {
                  await viewModel.signIn()
                }
              }
            }) {
              Group {
                if viewModel.isLoading {
                  ProgressView()
                    .tint(.white)
                } else {
                  Text(viewModel.isSignUp ? "Create Account" : "Sign In")
                }
              }
              .font(.headline)
              .foregroundStyle(.white)
              .frame(maxWidth: .infinity)
              .padding()
              .background(viewModel.isFormValid ? Color.blue : Color.blue.opacity(0.5))
              .cornerRadius(12)
            }
            .disabled(!viewModel.isFormValid || viewModel.isLoading)
          }
          .padding(.horizontal, 32)

          // Toggle sign in / sign up
          Button(action: {
            withAnimation {
              viewModel.isSignUp.toggle()
              viewModel.errorMessage = nil
            }
          }) {
            Text(viewModel.isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up")
              .font(.subheadline)
              .foregroundStyle(.blue)
          }

          Spacer()
        }
      }
      .navigationBarHidden(true)
    }
  }
}

#Preview {
  let authService = AuthService()
  LoginView(authService: authService)
    .environmentObject(authService)
}
