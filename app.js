var app = angular.module("loginApp", ["ngRoute"]);

app.config(function($routeProvider) {
  $routeProvider
    .when("/", {
      templateUrl: "login.html",
      controller: "LoginController"
    })
    .when("/dashboard", {
      templateUrl: "dashboard.html",
      controller: "DashboardController"
    })
    .otherwise({
      redirectTo: "/"
    });
});

// Service for authentication
app.factory("AuthService", function($rootScope, $location, $window) {
  var auth = {};

  // Hardcoded credentials
  var mockUser = {
    email: "admin@example.com",
    password: "123456",
    name: "Admin User"
  };

  auth.login = function(email, password) {
    if (email === mockUser.email && password === mockUser.password) {
      $rootScope.currentUser = mockUser;
      $window.localStorage.setItem("user", JSON.stringify(mockUser));
      return true;
    } else {
      return false;
    }
  };

  auth.isLoggedIn = function() {
    return !!$window.localStorage.getItem("user");
  };

  auth.getUser = function() {
    return JSON.parse($window.localStorage.getItem("user"));
  };

  auth.logout = function() {
    $rootScope.currentUser = null;
    $window.localStorage.removeItem("user");
    $location.path("/");
  };

  return auth;
});

// Login Controller
app.controller("LoginController", function($scope, $location, AuthService) {
  $scope.user = {};
  $scope.errorMsg = "";

  $scope.login = function(isValid) {
    if (!isValid) {
      $scope.errorMsg = "Please fill out all fields correctly.";
      return;
    }

    if (AuthService.login($scope.user.email, $scope.user.password)) {
      $location.path("/dashboard");
    } else {
      $scope.errorMsg = "Invalid email or password.";
    }
  };
});

// Dashboard Controller
app.controller("DashboardController", function($scope, $location, AuthService) {
  if (!AuthService.isLoggedIn()) {
    $location.path("/");
    return;
  }

  $scope.user = AuthService.getUser();

  $scope.logout = function() {
    AuthService.logout();
  };
});
